<?php

namespace App\Services;

use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Database\Eloquent\Collection;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ExportService
{
    public function exportToCsv(Collection $data, array $headers, string $filename): StreamedResponse
    {
        return response()->streamDownload(function () use ($data, $headers) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, $headers);

            foreach ($data as $row) {
                fputcsv($handle, is_array($row) ? $row : array_values($row->toArray()));
            }

            fclose($handle);
        }, "{$filename}.csv", [
            'Content-Type' => 'text/csv',
        ]);
    }

    public function exportToPdf(string $view, array $data, string $filename)
    {
        $pdf = Pdf::loadView($view, $data);

        return $pdf->download("{$filename}.pdf");
    }

    public function exportClientsCsv(Collection $clients): StreamedResponse
    {
        $rows = $clients->map(fn ($client) => [
            $client->id,
            $client->full_name,
            $client->email,
            $client->phone,
            $client->country,
            $client->status,
            $client->priority,
            $client->created_at?->format('Y-m-d'),
        ]);

        return $this->exportToCsv(
            $rows,
            ['ID', 'Name', 'Email', 'Phone', 'Country', 'Status', 'Priority', 'Created'],
            'clients-'.now()->format('Y-m-d')
        );
    }

    public function exportRequestsCsv(Collection $requests): StreamedResponse
    {
        $rows = $requests->map(fn ($request) => [
            $request->request_id,
            $request->client?->full_name,
            $request->service?->name,
            $request->status,
            $request->priority,
            $request->budget,
            $request->created_at?->format('Y-m-d'),
        ]);

        return $this->exportToCsv(
            $rows,
            ['Request ID', 'Client', 'Service', 'Status', 'Priority', 'Budget', 'Created'],
            'requests-'.now()->format('Y-m-d')
        );
    }
}
