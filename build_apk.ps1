# DHARTI - Complete Native Android APK Build Toolchain
# Compiles real AXML, resources.arsc, classes.dex, aligns, and signs with official debug keystore.
# Guarantees standard Linux forward slashes (/) for all APK assets to ensure 100% offline compatibility.

param (
    [switch]$Help
)

$ErrorActionPreference = "Stop"

Write-Host "================================================================================" -ForegroundColor Cyan
Write-Host "   DHARTI: National Land Acquisition Control Plane (SIH 26016)                 " -ForegroundColor Green
Write-Host "   Native Standalone Android APK Compiler & Signer                              " -ForegroundColor Green
Write-Host "================================================================================" -ForegroundColor Cyan

# Tool paths
$jdkHome = "C:\Program Files\Microsoft\jdk-17.0.20.101-hotspot"
$env:JAVA_HOME = $jdkHome
$env:PATH = "$jdkHome\bin;$env:PATH"

$sdkRoot = "C:\Users\bhard\AppData\Local\Android\Sdk"
$buildTools = "$sdkRoot\build-tools\34.0.0"
$platformDir = "$sdkRoot\platforms\android-34"
$jdkBin = "$jdkHome\bin"

$aapt2 = "$buildTools\aapt2.exe"
$aapt = "$buildTools\aapt.exe"
$d8 = "$buildTools\d8.bat"
$zipalign = "$buildTools\zipalign.exe"
$apksigner = "$buildTools\apksigner.bat"
$androidJar = "$platformDir\android.jar"
$javac = "$jdkBin\javac.exe"
$keytool = "$jdkBin\keytool.exe"

# Validate tools
$requiredTools = @($aapt2, $aapt, $d8, $zipalign, $apksigner, $androidJar, $javac, $keytool)
foreach ($t in $requiredTools) {
    if (-not (Test-Path $t)) {
        Write-Error "Required tool not found: $t"
    }
}
Write-Host "[1/7] Toolchain verified: AAPT2, AAPT, JAVAC (JDK 17), D8, ZIPALIGN, APKSIGNER, Platform-34" -ForegroundColor Green

# Prepare build workspace
$buildDir = "$PSScriptRoot\android\build"
$compiledResDir = "$buildDir\compiled_res"
$genDir = "$buildDir\gen"
$classesDir = "$buildDir\classes"
$dexDir = "$buildDir\dex"
$stagingDir = "$buildDir\staging"
$assetsDir = "$stagingDir\assets\www"

if (Test-Path $buildDir) { Remove-Item $buildDir -Recurse -Force }
New-Item -ItemType Directory -Path $compiledResDir -Force | Out-Null
New-Item -ItemType Directory -Path $genDir -Force | Out-Null
New-Item -ItemType Directory -Path $classesDir -Force | Out-Null
New-Item -ItemType Directory -Path $dexDir -Force | Out-Null
New-Item -ItemType Directory -Path $assetsDir -Force | Out-Null

# Copy web assets into staging/assets/www
Write-Host "[2/7] Bundling self-contained offline web assets..." -ForegroundColor Cyan
Copy-Item "$PSScriptRoot\web\index.html" "$assetsDir\index.html"
Copy-Item "$PSScriptRoot\web\manifest.json" "$assetsDir\manifest.json"
Copy-Item "$PSScriptRoot\web\service-worker.js" "$assetsDir\service-worker.js"
if (Test-Path "$PSScriptRoot\web\sw.js") { Copy-Item "$PSScriptRoot\web\sw.js" "$assetsDir\sw.js" }
if (Test-Path "$PSScriptRoot\web\favicon.ico") { Copy-Item "$PSScriptRoot\web\favicon.ico" "$assetsDir\favicon.ico" }
Copy-Item "$PSScriptRoot\web\assets" "$assetsDir\assets" -Recurse -Force
Copy-Item "$PSScriptRoot\web\css" "$assetsDir\css" -Recurse -Force
Copy-Item "$PSScriptRoot\web\js" "$assetsDir\js" -Recurse -Force
Copy-Item "$PSScriptRoot\web\data" "$assetsDir\data" -Recurse -Force

# Compile resources with aapt2
Write-Host "[3/7] Compiling Android resources with AAPT2..." -ForegroundColor Cyan
& $aapt2 compile --dir "$PSScriptRoot\android\app\src\main\res" -o "$compiledResDir\res.zip"
if ($LASTEXITCODE -ne 0) { throw "AAPT2 compile failed" }

# Link resources and generate base unaligned APK + R.java
Write-Host "[4/7] Linking resources & generating R.java with AAPT2..." -ForegroundColor Cyan
& $aapt2 link -I $androidJar `
    --manifest "$PSScriptRoot\android\app\src\main\AndroidManifest.xml" `
    -o "$buildDir\unaligned_base.apk" `
    --java $genDir `
    "$compiledResDir\res.zip" `
    --auto-add-overlay
if ($LASTEXITCODE -ne 0) { throw "AAPT2 link failed" }

# Compile Java source code (R.java + MainActivity.java)
Write-Host "[5/7] Compiling Java classes with javac..." -ForegroundColor Cyan
$javaFiles = @(
    (Get-ChildItem $genDir -Recurse -Filter *.java | Select-Object -ExpandProperty FullName),
    (Get-ChildItem "$PSScriptRoot\android\app\src\main\java" -Recurse -Filter *.java | Select-Object -ExpandProperty FullName)
)
& $javac -cp $androidJar -d $classesDir $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac compilation failed" }

# Convert bytecode to Dalvik Executable (classes.dex) with d8
Write-Host "[6/7] Converting bytecode to classes.dex using D8..." -ForegroundColor Cyan
$classFiles = Get-ChildItem $classesDir -Recurse -Filter *.class | Select-Object -ExpandProperty FullName
cmd /c "$d8 --lib `"$androidJar`" --output `"$stagingDir`" $($classFiles -join ' ')"
if ($LASTEXITCODE -ne 0) { throw "D8 dex compilation failed" }

# Inject classes.dex and all assets into unaligned_base.apk with AAPT using POSIX forward slashes
Write-Host "      Injecting classes.dex and assets using forward slashes..." -ForegroundColor Gray
$pythonScript = @"
import os, subprocess, sys

build_dir = r'$buildDir'
staging_dir = os.path.join(build_dir, 'staging')
apk_path = os.path.join(build_dir, 'unaligned_base.apk')
aapt = r'$aapt'

files_to_add = []
for root, _, filenames in os.walk(staging_dir):
    for f in filenames:
        rel = os.path.relpath(os.path.join(root, f), staging_dir).replace('\\', '/')
        files_to_add.append(rel)

cmd = [aapt, 'add', apk_path] + files_to_add
res = subprocess.run(cmd, cwd=staging_dir, capture_output=True, text=True)
if res.returncode != 0:
    print('AAPT add error:', res.stderr)
    sys.exit(res.returncode)
print(f'Successfully injected {len(files_to_add)} entries with standard forward slashes.')
"@

python -c $pythonScript
if ($LASTEXITCODE -ne 0) { throw "Failed to add assets into APK" }

# Ensure Keystore exists
$keystorePath = "$PSScriptRoot\android\dharti_debug.keystore"
if (-not (Test-Path $keystorePath)) {
    Write-Host "      Generating debug signing keystore..." -ForegroundColor Gray
    & $keytool -genkey -v -keystore $keystorePath -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=DHARTI, OU=MoRTH, O=GovOfIndia, L=NewDelhi, C=IN"
}

# Zipalign 4-byte boundary
Write-Host "[7/7] Aligning APK with ZIPALIGN (4-byte alignment)..." -ForegroundColor Cyan
$alignedApk = "$buildDir\aligned.apk"
& $zipalign -f -p 4 "$buildDir\unaligned_base.apk" $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

# Sign with apksigner (v2 + v3 schemes for Android 7.0 to 15)
Write-Host "      Signing APK with APKSIGNER (v2 + v3 schemes)..." -ForegroundColor Cyan
$finalApk = "$PSScriptRoot\web\downloads\dharti.apk"
cmd /c "$apksigner sign --ks `"$keystorePath`" --ks-pass pass:android --ks-key-alias androiddebugkey --key-pass pass:android --out `"$finalApk`" `"$alignedApk`""
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }

# Also copy to android/dharti.apk
Copy-Item $finalApk "$PSScriptRoot\android\dharti.apk" -Force

# Verify APK signature
Write-Host "`n==> Verifying APK digital signatures..." -ForegroundColor Cyan
cmd /c "$apksigner verify --verbose `"$finalApk`""

$hash = (Get-FileHash $finalApk -Algorithm SHA256).Hash
$size = (Get-Item $finalApk).Length

Write-Host "`n================================================================================" -ForegroundColor Green
Write-Host "   [SUCCESS] 100% Valid Standalone Android APK Created!                         " -ForegroundColor Green
Write-Host "   Location : $finalApk" -ForegroundColor White
Write-Host "   Size     : $size bytes ($([math]::Round($size/1024/1024, 2)) MB)" -ForegroundColor White
Write-Host "   SHA-256  : $hash" -ForegroundColor White
Write-Host "================================================================================" -ForegroundColor Green
