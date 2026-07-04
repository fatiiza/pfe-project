<?php

namespace App\Services;

use App\Models\Invoice;
use App\Models\InvoiceItem;
use App\Models\Payment;
use App\Repositories\PaymentRepository;
use Illuminate\Support\Facades\DB;

class PaymentService
{
    public function __construct(
        protected PaymentRepository $repository,
        protected EmailService $emailService,
    ) {
    }

    public function generatePaymentId(): string
    {
        $year = now()->year;
        $lastPayment = $this->repository->getLastPaymentForYear($year);

        if ($lastPayment) {
            $lastNumber = (int) substr($lastPayment->payment_id, -5);
            $nextNumber = $lastNumber + 1;
        } else {
            $nextNumber = 1;
        }

        return sprintf('PAY-%d-%05d', $year, $nextNumber);
    }

    public function create(array $data): Payment
    {
        return DB::transaction(function () use ($data) {
            $data['payment_id'] = $this->generatePaymentId();
            $data['remaining_balance'] = ($data['total_price'] ?? 0) - ($data['deposit'] ?? 0);

            $payment = $this->repository->create($data);

            if (($data['deposit'] ?? 0) > 0) {
                $this->emailService->sendPaymentReceived($payment);
            }

            return $payment->load(['client', 'serviceRequest']);
        });
    }

    public function recordPayment(Payment $payment, float $amount, string $method): Payment
    {
        return DB::transaction(function () use ($payment, $amount, $method) {
            $newDeposit = $payment->deposit + $amount;
            $remaining = max(0, $payment->total_price - $newDeposit);

            $status = $remaining <= 0 ? 'paid' : 'partial';

            $payment->update([
                'deposit' => $newDeposit,
                'remaining_balance' => $remaining,
                'payment_method' => $method,
                'payment_date' => now(),
                'status' => $status,
            ]);

            $this->emailService->sendPaymentReceived($payment->fresh());

            return $payment->fresh();
        });
    }

    public function generateInvoice(Payment $payment, array $items, float $taxRate = 0): Invoice
    {
        return DB::transaction(function () use ($payment, $items, $taxRate) {
            $subtotal = collect($items)->sum(fn ($item) => $item['quantity'] * $item['unit_price']);
            $tax = $subtotal * ($taxRate / 100);
            $total = $subtotal + $tax;

            $invoiceNumber = 'INV-'.now()->format('Y').'-'.str_pad(
                Invoice::query()->whereYear('created_at', now()->year)->count() + 1,
                5,
                '0',
                STR_PAD_LEFT
            );

            $invoice = Invoice::query()->create([
                'invoice_number' => $invoiceNumber,
                'client_id' => $payment->client_id,
                'company_id' => $payment->company_id,
                'service_request_id' => $payment->service_request_id,
                'payment_id' => $payment->id,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'total' => $total,
                'status' => 'sent',
                'issued_at' => now(),
                'due_at' => $payment->due_date ?? now()->addDays(30),
            ]);

            foreach ($items as $item) {
                InvoiceItem::query()->create([
                    'invoice_id' => $invoice->id,
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'total' => $item['quantity'] * $item['unit_price'],
                ]);
            }

            $payment->update(['invoice_number' => $invoiceNumber]);

            $this->emailService->sendInvoiceGenerated($invoice->load('items', 'client'));

            return $invoice;
        });
    }
}
