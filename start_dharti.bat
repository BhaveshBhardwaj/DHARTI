@echo off
title DHARTI - National Land Acquisition Control Plane (SIH 26016)
echo ================================================================================
echo    DHARTI: Whole System Launcher (SIH 26016)
echo    Verifying server readiness before launching browser...
echo ================================================================================

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0run_system.ps1"

pause
