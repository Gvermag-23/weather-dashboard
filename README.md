# Weather Dashboard

React (Vite) frontend and Node/Express backend. The frontend calls the backend API through the Vite dev proxy.

## Status
- Frontend + backend + connection complete.
- Backend uses **real weather data** from OpenWeatherMap (`/data/2.5/weather`, metric units).

## Structure
```text
weather dashboard/
  frontend/    React UI (Vite dev server; proxies /api -> http://localhost:3000)
  backend/     Express API (GET /api/weather?city=...)
  README.md
```

## API contract
- `GET /api/health` -> `{ "status": "ok" }`
- `GET /api/weather?city=London` -> `200`:
  ```json
  { "city": "London", "temperature": 18.2, "condition": "Overcast clouds", "humidity": 65, "windSpeed": 12.6, "updatedAt": "2026-12-20T10:00:00.000Z" }
  ```
- Missing/blank `city` -> `400` `{ "message": "City is required.", "code": "BAD_REQUEST" }`
- Unknown city -> `404` `{ "message": "City \"...\" was not found.", "code": "CITY_NOT_FOUND" }`
- Unknown route -> `404` `{ "message": "Route not found.", "code": "NOT_FOUND" }`
- Provider/config errors -> `5xx` `{ "message": "...", "code": "WEATHER_PROVIDER_ERROR" | "WEATHER_CONFIG_ERROR" }`

## Setup (real API key)
1. Create an OpenWeatherMap API key: https://openweathermap.org/api
2. Configure backend env:
   ```powershell
   cd "E:\weather dashboard\backend"
   Copy-Item .env.example .env
   ```
3. Edit `backend/.env` and set:
   ```env
   OPENWEATHER_API_KEY=your_real_api_key_here
   ```
`backend/.env` is gitignored (the key stays local).

## Run from scratch
Requirements: Node.js + npm.

### 1) Backend
```powershell
cd "E:\weather dashboard\backend"
npm install
npm run dev
```
Backend: `http://localhost:3000`.

### 2) Frontend (new terminal)
```powershell
cd "E:\weather dashboard\frontend"
npm install
npm run dev
```
Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

## Tests
```powershell
cd "E:\weather dashboard\backend"
npm test

cd "E:\weather dashboard\frontend"
npm test
```
Backend tests mock the OpenWeatherMap fetch (no real API key/network required).

## Build / production checks
```powershell
cd "E:\weather dashboard\frontend"
npm run build
```
Production static build is written to `frontend/dist/`.

## Validation
- City is required.
- City name is limited to 100 characters.
- Frontend fetch requests have a 10-second timeout.

## Notes
- The root `index.html` is a pre-existing file and is not used by the app.
- `frontend/.env.example` contains `VITE_API_BASE_URL=/api`; for production, set it to your deployed API base URL or keep `/api` behind a reverse proxy.
- `backend/.env.example` contains `PORT`, `FRONTEND_ORIGIN`, and `OPENWEATHER_API_KEY`.
- Wind speed is returned in km/h (converted from OpenWeatherMap m/s).
