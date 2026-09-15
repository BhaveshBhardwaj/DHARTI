# DHARTI - C++ Control Plane Backend Launcher
param (
    [switch]$Poll,
    [switch]$PollNational,
    [switch]$ScrapeAll,
    [switch]$ListPortals,
    [switch]$Benchmark,
    [switch]$Test,
    [string]$Corridor = "NHAI-NE7-PKG-04",
    [string]$Explain = ""
)

$ErrorActionPreference = "Stop"

Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "   DHARTI: National Land Acquisition Control Plane (SIH 26016)                 " -ForegroundColor Green
Write-Host "   High-Performance Pure C++17 Modular Backend & Evidence Engine               " -ForegroundColor Green
Write-Host "================================================================================" -ForegroundColor Cyan

# Check if binary exists, else build it
if (-not (Test-Path "bin/dharti_cli") -and -not (Test-Path "bin/dharti_cli.exe")) {
    Write-Host "[INFO] Backend CLI binary not found. Compiling via build.ps1..." -ForegroundColor Yellow
    powershell -ExecutionPolicy Bypass -File .\build.ps1
}

# Determine execution platform (WSL or Native Windows)
$hasWsl = $null -ne (Get-Command wsl -ErrorAction SilentlyContinue)

if ($Test) {
    Write-Host "[RUN] Executing DHARTI C++ Automated Test Suite..." -ForegroundColor Cyan
    if ($hasWsl -and (Test-Path "tests/cpp/test_dharti_core")) {
        wsl ./tests/cpp/test_dharti_core
    } elseif (Test-Path "tests/cpp/test_dharti_core.exe") {
        & .\tests\cpp\test_dharti_core.exe
    } else {
        wsl make test
    }
    exit 0
}

$cliArgs = @()
if ($Poll) {
    $cliArgs += "--poll"
    Write-Host "[DAEMON] Starting Real-Time Recurring Polling Daemon..." -ForegroundColor Yellow
} elseif ($PollNational) {
    $cliArgs += "--poll-national"
    Write-Host "[POLL] Executing National Corridors Ingestion Polling..." -ForegroundColor Yellow
} elseif ($ScrapeAll) {
    $cliArgs += @("--scrape-all", $Corridor)
    Write-Host "[SCRAPER] Executing Concurrent Multi-Source 15-Portal Mesh for Corridor: $Corridor..." -ForegroundColor Yellow
} elseif ($ListPortals) {
    $cliArgs += "--list-portals"
} elseif ($Benchmark) {
    $cliArgs += @("--benchmark", "1000")
    Write-Host "[BENCH] Executing Real Wall-Clock Hardware Processing Benchmark..." -ForegroundColor Yellow
} elseif ($Explain -ne "") {
    $cliArgs += @("--explain", $Explain)
    Write-Host "[EXPLAIN] Executing Explanatory Query Engine for: `"$Explain`"..." -ForegroundColor Yellow
} else {
    Write-Host "[INFO] Executing Real Data Ingestion, SIA Audit, Corridor PCI & Cryptographic Ledger..." -ForegroundColor Yellow
}

if ($hasWsl -and (Test-Path "bin/dharti_cli")) {
    if ($cliArgs.Count -gt 0) {
        wsl ./bin/dharti_cli $cliArgs
    } else {
        wsl ./bin/dharti_cli
    }
} elseif (Test-Path "bin/dharti_cli.exe") {
    if ($cliArgs.Count -gt 0) {
        & .\bin\dharti_cli.exe $cliArgs
    } else {
        & .\bin\dharti_cli.exe
    }
} else {
    Write-Host "[INFO] Building backend with make in WSL..." -ForegroundColor Yellow
    wsl make all
    wsl ./bin/dharti_cli $cliArgs
}
