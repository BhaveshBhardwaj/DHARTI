# DHARTI - Light Theme Web UI Launcher
Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "   DHARTI: National Land Acquisition Control Plane (SIH 26016)                 " -ForegroundColor Green
Write-Host "   Light Theme Interactive Web UI & Manual Testing Sandbox                     " -ForegroundColor Green
Write-Host "================================================================================" -ForegroundColor Cyan

$Port = 8080
$WebDir = Join-Path $PSScriptRoot "web"

Write-Host "[INFO] Serving UI from: $WebDir" -ForegroundColor Yellow
Write-Host "[INFO] Local URL: http://localhost:$Port" -ForegroundColor Yellow

$pyBin = if (Get-Command py -ErrorAction SilentlyContinue) { "py" } elseif (Get-Command python -ErrorAction SilentlyContinue) { "python" } elseif (Get-Command python3 -ErrorAction SilentlyContinue) { "python3" } else { $null }

# Check if port is already listening
$isListening = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if (-not $isListening) {
    Write-Host "[INFO] Starting web server in background..." -ForegroundColor Yellow
    if ($pyBin) {
        Start-Process powershell -ArgumentList "-WindowStyle", "Hidden", "-Command", "Set-Location '$WebDir'; & '$pyBin' -m http.server $Port"
    } else {
        Start-Process powershell -ArgumentList "-WindowStyle", "Hidden", "-Command", "Set-Location '$WebDir'; npx -y serve -l $Port ."
    }

    # Poll port until ready
    $ready = $false
    $retries = 0
    while (-not $ready -and $retries -lt 30) {
        Start-Sleep -Milliseconds 250
        $retries++
        try {
            $client = New-Object System.Net.Sockets.TcpClient
            $connectTask = $client.ConnectAsync("127.0.0.1", $Port)
            if ($connectTask.Wait(400) -and $client.Connected) {
                $client.Close()
                $ready = $true
            }
        } catch {}
    }
}

Write-Host "[INFO] Server is active! Opening default browser..." -ForegroundColor Green
Start-Process "http://localhost:$Port"

