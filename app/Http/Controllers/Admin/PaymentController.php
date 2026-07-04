<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePaymentRequest;
use App\Models\Payment;
use App\Repositories\PaymentRepository;
use App\Services\PaymentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function __construct(
        protected PaymentRepository $repository,
        protected PaymentService $paymentService,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $payments = $this->repository->paginate(
            $request->integer('per_page', 15),
            $request->only(['status', 'client_id', 'search'])
        );

        return response()->json($payments);
    }

    public function store(StorePaymentRequest $request): JsonResponse
    {
        $payment = $this->paymentService->create($request->validated());

        return response()->json(['data' => $payment], 201);
    }

    public function show(Payment $payment): JsonResponse
    {
        return response()->json([
            'data' => $payment->load(['client', 'company', 'serviceRequest', 'invoice.items']),
        ]);
    }

    public function recordPayment(Request $request, Payment $payment): JsonResponse
    {
        $request->validate([
            'amount' => ['required', 'numeric', 'min:0.01'],
            'payment_method' => ['required', 'in:bank_transfer,credit_card,cash,check,paypal,other'],
        ]);

        $updated = $this->paymentService->recordPayment(
            $payment,
            $request->float('amount'),
            $request->payment_method
        );

        return response()->json(['data' => $updated]);
    }

    public function generateInvoice(Request $request, Payment $payment): JsonResponse
    {
        $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.description' => ['required', 'string'],
            'items.*.quantity' => ['required', 'integer', 'min:1'],
            'items.*.unit_price' => ['required', 'numeric', 'min:0'],
            'tax_rate' => ['nullable', 'numeric', 'min:0', 'max:100'],
        ]);

        $invoice = $this->paymentService->generateInvoice(
            $payment,
            $request->items,
            $request->float('tax_rate', 0)
        );

        return response()->json(['data' => $invoice->load('items')], 201);
    }
}
