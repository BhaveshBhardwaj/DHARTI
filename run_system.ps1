# DHARTI - Whole System Launcher (Frontend & Backend)
param (
    [int]$Port = 8080,
    [switch]$BackendOnly,
    [switch]$FrontendOnly,
    [switch]$PollDaemon,
    [switch]$ScrapeAll,
    [switch]$NoBrowser
)

$ErrorActionPreference = "Stop"

Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "   DHARTI: National Land Acquisition Control Plane (SIH 26016)                 " -ForegroundColor Green
Write-Host "   Whole System Orchestrator: Pure C++ Backend + Web UI Cockpit                 " -ForegroundColor Green
Write-Host "================================================================================" -ForegroundColor Cyan

# 1. Backend Verification / Execution
if (-not $FrontendOnly) {
    Write-Host "`n[STEP 1/2] Launching DHARTI C++ Control Plane Backend..." -ForegroundColor Cyan

    if (-not (Test-Path "bin/dharti_cli") -and -not (Test-Path "bin/dharti_cli.exe")) {
        Write-Host "  --> Building C++ Core & CLI binaries..." -ForegroundColor Yellow
        powershell -ExecutionPolicy Bypass -File .\build.ps1
    }

    if ($PollDaemon) {
        Write-Host "  --> Starting C++ Real-Time Recurring Polling Daemon in background..." -ForegroundColor Yellow
        Start-Process powershell -ArgumentList "-NoExit", "-ExecutionPolicy", "Bypass", "-File", ".\run_backend.ps1", "-Poll" -WindowStyle Normal
    } elseif ($ScrapeAll) {
        Write-Host "  --> Executing Concurrent 15-Portal Scraping Mesh..." -ForegroundColor Yellow
        powershell -ExecutionPolicy Bypass -File .\run_backend.ps1 -ScrapeAll
    } else {
        Write-Host "  --> Executing Domain Audit, Invariant Verification & Corridor PCI Simulation..." -ForegroundColor Yellow
        powershell -ExecutionPolicy Bypass -File .\run_backend.ps1
    }
}

# 2. Frontend Server & Browser Launch
if (-not $BackendOnly) {
    Write-Host "`n[STEP 2/2] Launching DHARTI Web UI Frontend (Port: $Port)..." -ForegroundColor Cyan

    # Check if port is already listening
    $isListening = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue

    if ($isListening) {
        Write-Host "  --> Web UI & REST server is already active on http://localhost:$Port" -ForegroundColor Green
    } else {
        Write-Host "  --> Starting DHARTI Integrated REST API & Web UI Server (Port: $Port)..." -ForegroundColor Yellow
        $ServerScript = Join-Path $PSScriptRoot "scripts\dharti_api_server.py"
        $pyBin = if (Get-Command py -ErrorAction SilentlyContinue) { "py" } elseif (Get-Command python -ErrorAction SilentlyContinue) { "python" } elseif (Get-Command python3 -ErrorAction SilentlyContinue) { "python3" } else { $null }

        if ($pyBin -and (Test-Path $ServerScript)) {
            Start-Process powershell -ArgumentList "-WindowStyle", "Hidden", "-Command", "& '$pyBin' '$ServerScript' $Port"
        } elseif ($pyBin) {
            $WebDir = Join-Path $PSScriptRoot "web"
            Start-Process powershell -ArgumentList "-WindowStyle", "Hidden", "-Command", "Set-Location '$WebDir'; & '$pyBin' -m http.server $Port"
        } else {
            $WebDir = Join-Path $PSScriptRoot "web"
            Start-Process powershell -ArgumentList "-WindowStyle", "Hidden", "-Command", "Set-Location '$WebDir'; npx -y serve -l $Port ."
        }
        # Actively poll port until the TCP socket is verified open and ready
        Write-Host "  --> Verifying server readiness on port $Port..." -ForegroundColor Yellow
        $serverReady = $false
        $retries = 0
        while (-not $serverReady -and $retries -lt 30) {
            Start-Sleep -Milliseconds 250
            $retries++
            try {
                $client = New-Object System.Net.Sockets.TcpClient
                $connectTask = $client.ConnectAsync("127.0.0.1", $Port)
                if ($connectTask.Wait(400) -and $client.Connected) {
                    $client.Close()
                    $serverReady = $true
                }
            } catch {
                # Keep waiting for server initialization
            }
        }
        if ($serverReady) {
            Write-Host "  --> Server is verified ONLINE and ready to accept traffic!" -ForegroundColor Green
        } else {
            Write-Host "  --> [WARN] Server initialization took longer than usual, proceeding..." -ForegroundColor Yellow
        }
    }

    $appUrl = "http://localhost:$Port"
    Write-Host "  --> DHARTI Cockpit Dashboard URL: $appUrl" -ForegroundColor Green

    if (-not $NoBrowser) {
        Write-Host "  --> Launching default browser..." -ForegroundColor Cyan
        Start-Process $appUrl
    }
}

Write-Host "`n================================================================================" -ForegroundColor Cyan
Write-Host "   DHARTI Whole System is RUNNING SUCCESSFULLY!                                 " -ForegroundColor Green
Write-Host "   Frontend : http://localhost:$Port                                            " -ForegroundColor White
Write-Host "   Backend  : Pure C++17 Core Engine (bin/dharti_cli)                           " -ForegroundColor White
Write-Host "================================================================================" -ForegroundColor Cyan
