<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $title ?? 'Report' }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; font-size: 12px; color: #333; }
        h1 { font-size: 18px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f5f5f5; }
        .footer { margin-top: 30px; font-size: 10px; color: #666; }
    </style>
</head>
<body>
    <h1>{{ $title ?? 'Infinity Business Solutions Report' }}</h1>
    @if(isset($subtitle))<p>{{ $subtitle }}</p>@endif
    @yield('content')
    <div class="footer">Generated on {{ now()->format('F j, Y g:i A') }}</div>
</body>
</html>
