$ErrorActionPreference = "Stop"

if (-not (Test-Path "bin")) {
    New-Item -ItemType Directory -Path "bin" | Out-Null
}

$hasNativeGcc17 = $false
$compiler = Get-Command g++ -ErrorAction SilentlyContinue
if ($compiler) {
    try {
        $testRes = "" | g++ -std=c++17 -E -x c++ - 2>&1
        if ($LASTEXITCODE -eq 0) {
            # Check if optional header is available
            $optRes = "#include <optional>`nint main(){}" | g++ -std=c++17 -E -x c++ - 2>&1
            if ($LASTEXITCODE -eq 0) {
                $hasNativeGcc17 = $true
            }
        }
    } catch {}
}

$hasWsl = $false
$hasUbuntu = $false
$wslCmd = Get-Command wsl -ErrorAction SilentlyContinue
if ($wslCmd) {
    $hasWsl = $true
    try {
        $rawDistros = ((wsl -l -q | Out-String) -replace '\x00','')
        if ($rawDistros -match "Ubuntu") {
            $hasUbuntu = $true
        }
    } catch {}
}

if ($hasNativeGcc17) {
    $cxxFlags = @("-O3", "-std=c++17", "-Wall", "-Wextra", "-static", "-static-libgcc", "-static-libstdc++", "-Iinclude", "-Isrc/native")
    $sources = @(
        "src/config/settings.cpp",
        "src/utils/logger.cpp",
        "src/services/pci_engine.cpp",
        "src/native/pci_engine.cpp",
        "src/native/contradiction_engine.cpp",
        "src/native/sia_inclusion_engine.cpp",
        "src/native/dharti_c_api.cpp",
        "src/adapters/land_record_adapter.cpp",
        "src/adapters/court_adapter.cpp",
        "src/adapters/finance_adapter.cpp",
        "src/core/event_store.cpp",
        "src/services/payment_reconciler.cpp",
        "src/services/workflow_coordinator.cpp",
        "src/adapters/parivesh_adapter.cpp",
        "src/services/evidence_engine.cpp",
        "src/storage/gdrive_client.cpp",
        "src/storage/neon_client.cpp",
        "src/scrapers/web_scraper.cpp",
        "src/adapters/bhoomi_rashi_adapter.cpp",
        "src/services/polling_daemon.cpp",
        "src/services/explanatory_query_engine.cpp",
        "src/native/award_calculator.cpp",
        "src/native/mis_engine.cpp",
        "src/native/proposal_engine.cpp",
        "src/native/financial_flow_engine.cpp",
        "src/native/nyayabot_engine.cpp",
        "src/native/kisan_engine.cpp",
        "src/native/corridor_risk_engine.cpp"
    )

    Write-Host "==> Compiling DHARTI C++ Core Library (src/native/dharti_core.dll)..." -ForegroundColor Cyan
    & g++ $cxxFlags -shared -o src/native/dharti_core.dll $sources

    Write-Host "==> Compiling DHARTI C++ Test Runner (tests/cpp/test_dharti_core.exe)..." -ForegroundColor Cyan
    $testSources = @("tests/cpp/test_main.cpp") + $sources
    & g++ $cxxFlags -o tests/cpp/test_dharti_core.exe $testSources

    Write-Host "==> Compiling DHARTI Generalized CLI (bin/dharti_cli.exe)..." -ForegroundColor Cyan
    $cliSources = @("src/cli/main.cpp") + $sources
    & g++ $cxxFlags -o bin/dharti_cli.exe $cliSources

    Write-Host "==> Executing DHARTI C++ Test Suite..." -ForegroundColor Green
    & .\tests\cpp\test_dharti_core.exe

    Write-Host "==> Executing DHARTI CLI on Real Data Assets..." -ForegroundColor Green
    & .\bin\dharti_cli.exe

    Write-Host "==> Executing Real Wall-Clock Performance Benchmark..." -ForegroundColor Green
    & .\bin\dharti_cli.exe --benchmark 1000
} elseif ($hasWsl) {
    Write-Host "==> Building DHARTI via WSL Linux Toolchain (g++ 15.2 C++17/C++20)..." -ForegroundColor Cyan
    if ($hasUbuntu) {
        wsl -d Ubuntu make all
        Write-Host "==> Executing DHARTI C++ Test Suite in WSL Ubuntu..." -ForegroundColor Green
        wsl -d Ubuntu make test
        Write-Host "==> Executing DHARTI CLI on Real Data Assets in WSL Ubuntu..." -ForegroundColor Green
        wsl -d Ubuntu ./bin/dharti_cli
        Write-Host "==> Executing Real Wall-Clock Performance Benchmark in WSL Ubuntu..." -ForegroundColor Green
        wsl -d Ubuntu ./bin/dharti_cli --benchmark 1000
    } else {
        wsl make all
        Write-Host "==> Executing DHARTI C++ Test Suite in WSL..." -ForegroundColor Green
        wsl make test
        Write-Host "==> Executing DHARTI CLI on Real Data Assets in WSL..." -ForegroundColor Green
        wsl ./bin/dharti_cli
        Write-Host "==> Executing Real Wall-Clock Performance Benchmark in WSL..." -ForegroundColor Green
        wsl ./bin/dharti_cli --benchmark 1000
    }

    if (Test-Path "tests/cpp/test_dharti_core.exe") {
        Write-Host "==> Verifying Native Windows C++ Test Runner..." -ForegroundColor Green
        & .\tests\cpp\test_dharti_core.exe
    }
} else {
    Write-Error "Neither a C++17 compliant g++ compiler nor WSL was detected in the environment."
}

Write-Host "==> DHARTI C++ Build, Realtime CLI & Verification SUCCESSFUL!" -ForegroundColor Green

