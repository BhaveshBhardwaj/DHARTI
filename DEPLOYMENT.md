# DHARTI: Separate Frontend and Backend Deployment

This deployment runs the static frontend and Python/C++ API as two services.

```text
Vercel frontend:  web/
Render backend:   Dockerfile -> Python API + compiled C++ binary
Database:         Neon PostgreSQL
```

## 1. Backend on Render

Create a new **Web Service** from this repository.

```text
Environment: Docker
Dockerfile:  ./Dockerfile
Health path: /api/health
```

Add these Render environment variables. Use the real values in the Render dashboard,
not in Git:

```env
PORT=8080
FRONTEND_ORIGIN=https://YOUR-FRONTEND.vercel.app
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
NEON_DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
GDRIVE_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GDRIVE_VAULT_FOLDER_ID=YOUR_FOLDER_ID
```

After deployment, verify:

```text
https://YOUR-BACKEND.onrender.com/api/health
```

## 2. Frontend on Vercel

Import the same repository as a Vercel project. Set:

```text
Root Directory: .
Build Command: python scripts/generate_frontend_config.py
Output Directory: web
```

Add this Vercel environment variable:

```env
DHARTI_API_URL=https://YOUR-BACKEND.onrender.com
```

The build writes that value into `web/js/api_config.js`. It is a public URL,
not a secret. Redeploy the frontend after changing it.

## 3. Local split test

Backend PowerShell:

```powershell
$env:FRONTEND_ORIGIN = "http://localhost:5500"
python scripts/dharti_api_server.py 8080
```

Frontend PowerShell, from the repository root:

```powershell
$env:DHARTI_API_URL = "http://localhost:8080"
python scripts/generate_frontend_config.py
python -m http.server 5500 --directory web
```

Open `http://localhost:5500` and check:

```text
http://localhost:8080/api/health
```

## Important

The C++ CLI is compiled into the backend image, but it is not a continuously
running API process. The current frontend talks to the Python API. Run polling
or scraping as a separate Render worker/cron service later.

Rotate any database password that was previously stored in a local `.env` file.
Never put `DATABASE_URL`, Google credentials, or database passwords in Vercel.