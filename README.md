# Eye Disease Detection Web Application

This project provides an end-to-end AI screening workflow for:

- Anemia detection from eye images (TensorFlow model)
- Jaundice detection from eye images (YOLO model)

It includes:

- FastAPI backend for inference APIs
- React + Vite frontend for upload, prediction, explainability, and history

## Tech Stack

- Backend: FastAPI, Uvicorn, TensorFlow, Ultralytics YOLO, Pillow, NumPy
- Frontend: React, Vite, Tailwind CSS, Framer Motion

## Project Structure

```text
Eye_Disease/
	main.py                      # FastAPI backend
	best_anemia_model.h5         # Anemia model
	Jaundice/
		best.pt                    # Jaundice YOLO model
	Web-app/                     # React frontend
		package.json
		src/
```

## Prerequisites

- Python 3.11+ (3.11 or 3.12 recommended)
- Node.js 18+ and npm

## Setup

### 1. Backend setup

From project root:

```powershell
cd K:\Eye_Disease

# Create virtual environment (skip if .venv already exists)
python -m venv .venv

# Activate venv (PowerShell)
.\.venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt
```

### 2. Frontend setup

In a separate terminal:

```powershell
cd K:\Eye_Disease\Web-app
npm install
```

## Run the Application (Frontend + Backend)

Use two terminals.

### Terminal 1: Start backend

```powershell
cd K:\Eye_Disease
.\.venv\Scripts\Activate.ps1
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

Backend URLs:

- API base: `http://127.0.0.1:8000`
- Health check: `http://127.0.0.1:8000/health`

### Terminal 2: Start frontend

```powershell
cd K:\Eye_Disease\Web-app
npm run dev
```

Frontend URL:

- App: `http://localhost:5173`

## API Endpoints

- `GET /health` -> backend health status
- `POST /predict/anemia` -> anemia prediction from uploaded image file
- `POST /predict/jaundice` -> jaundice prediction from uploaded image file

Expected response fields:

- `prediction` (string)
- `confidence` (number)
- `severity` (string)
- `gradcam` (base64 image data URL or null)

## Notes

- The frontend uses `VITE_API_BASE_URL` if set, otherwise defaults to `http://localhost:8000`.
- Keep `best_anemia_model.h5` and `Jaundice/best.pt` in their current locations.
- Prediction history is stored in browser localStorage.

## Troubleshooting

- If backend fails to start, verify model files exist:
  - `K:\Eye_Disease\best_anemia_model.h5`
  - `K:\Eye_Disease\Jaundice\best.pt`
- If frontend cannot call backend, ensure backend is running on port `8000`.
- If PowerShell blocks activation scripts, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```
