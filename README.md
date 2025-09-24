# Travel Assist Starter

A full-stack demo project with **React frontend + Node/Express backend + MongoDB**.

## Features
- User registration (username, phone, email)
- Live location capture via browser
- Weather info from OpenWeatherMap
- Nearby tourist places, hotels, petrol bunks, garages via Google Places API
- Fallback helpers if location not available
- Budget filter for hotels/restaurants
- Safety info placeholder for women travelers
- Interactive map with Leaflet

---

## Setup Instructions

### 1. Clone or download the project
```bash
git clone https://github.com/YOUR_USERNAME/travel-assist-starter.git
cd travel-assist-starter
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
- Edit `.env` with your values:
  - `MONGODB_URI` → your MongoDB Atlas URI
  - `GOOGLE_API_KEY` → your Google Maps Places API key
  - `OPENWEATHER_KEY` → your OpenWeatherMap API key

Run backend:
```bash
npm start
```
Backend runs at `http://localhost:4000`

### 3. Frontend setup
```bash
cd ../frontend
npm install
cp .env.example .env
```
- Edit `.env` with your backend URL (default `http://localhost:4000`)

Run frontend:
```bash
npm run dev
```
Frontend runs at `http://localhost:5173`

---

## GitHub Upload
After unzipping locally:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/travel-assist-starter.git
git branch -M main
git push -u origin main
```

---

## Deployment
- **Backend** → Render/Railway/Heroku (set env variables there)
- **Frontend** → Vercel/Netlify (set VITE_BACKEND_URL to backend URL)

---

## Notes
- API keys must be kept secret. Never commit `.env` files to GitHub.
- This is a demo; refine safety logic and data sources before production.
