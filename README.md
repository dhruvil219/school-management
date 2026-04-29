# 🏫 School Management API

A Node.js REST API for managing school data with proximity-based sorting, built with **Express.js** and **MySQL**.

---

## 📁 Project Structure

```
school-management/
├── src/
│   ├── index.js              # App entry point
│   ├── config/
│   │   └── db.js             # MySQL pool + auto table creation
│   ├── routes/
│   │   └── schools.js        # /addSchool and /listSchools
│   ├── middleware/
│   │   └── validate.js       # express-validator error handler
│   └── utils/
│       └── distance.js       # Haversine formula
├── docs/
│   ├── schema.sql            # Manual DB setup + seed data
│   └── postman-collection.json
├── .env.example
├── package.json
└── README.md
```

---

## ⚙️ Setup & Installation

### 1. Prerequisites
- Node.js >= 16
- MySQL 8.x (local or cloud — PlanetScale, Railway, Aiven, etc.)

### 2. Clone & install
```bash
git clone <your-repo-url>
cd school-management
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
```

### 4. Create database
```bash
mysql -u root -p < docs/schema.sql
```
> Or run just the `CREATE DATABASE` and `CREATE TABLE` statements — the app will auto-create the table on first boot too.

### 5. Run
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## 🔌 API Reference

### Base URL
```
http://localhost:3000
```

---

### `POST /addSchool`

Adds a new school to the database.

**Request Body** (`application/json`)

| Field       | Type   | Required | Constraints                  |
|-------------|--------|----------|------------------------------|
| `name`      | string | ✅        | Non-empty, max 255 chars     |
| `address`   | string | ✅        | Non-empty, max 500 chars     |
| `latitude`  | float  | ✅        | Between −90 and 90           |
| `longitude` | float  | ✅        | Between −180 and 180         |

**Example Request**
```json
POST /addSchool
Content-Type: application/json

{
  "name": "Delhi Public School",
  "address": "Mathura Road, New Delhi, 110025",
  "latitude": 28.5672,
  "longitude": 77.2100
}
```

**Success Response — 201 Created**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Delhi Public School",
    "address": "Mathura Road, New Delhi, 110025",
    "latitude": 28.5672,
    "longitude": 77.21
  }
}
```

**Validation Error — 422**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "latitude", "message": "Latitude must be a number between -90 and 90" }
  ]
}
```

---

### `GET /listSchools`

Returns all schools sorted by proximity to the user's location.

**Query Parameters**

| Parameter   | Type  | Required | Description                    |
|-------------|-------|----------|--------------------------------|
| `latitude`  | float | ✅        | User's latitude  (−90 to 90)  |
| `longitude` | float | ✅        | User's longitude (−180 to 180)|

**Example Request**
```
GET /listSchools?latitude=28.6139&longitude=77.2090
```

**Success Response — 200 OK**
```json
{
  "success": true,
  "message": "2 school(s) found, sorted by proximity",
  "user_location": { "latitude": 28.6139, "longitude": 77.209 },
  "data": [
    {
      "id": 1,
      "name": "Delhi Public School",
      "address": "Mathura Road, New Delhi, 110025",
      "latitude": 28.5672,
      "longitude": 77.21,
      "created_at": "2024-01-15T10:30:00.000Z",
      "distance_km": 5.19
    },
    {
      "id": 3,
      "name": "Cathedral School",
      "address": "CST Road, Mumbai, 400098",
      "latitude": 19.076,
      "longitude": 72.8777,
      "created_at": "2024-01-15T10:32:00.000Z",
      "distance_km": 1157.43
    }
  ]
}
```

---

## 📐 Distance Algorithm

Uses the **Haversine formula** which accounts for Earth's curvature:

```
a = sin²(Δlat/2) + cos(lat1) × cos(lat2) × sin²(Δlon/2)
distance = 2R × atan2(√a, √(1−a))   where R = 6371 km
```

Results are returned in kilometres, rounded to 2 decimal places.

---

## 🚀 Deploying to Railway (Free Hosting)

1. Push code to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Add a MySQL plugin → copy credentials to environment variables
4. Set `PORT` env var (Railway injects it automatically)
5. Your live URL will be: `https://your-app.up.railway.app`

**Other options**: Render.com · Fly.io · Cyclic.sh · Vercel (serverless)

---

## 🧪 Postman Collection

Import `docs/postman-collection.json` into Postman:

1. Open Postman → **Import** → select the file
2. Set the `base_url` collection variable to your live URL
3. Run all requests — example responses are pre-populated

---

## 🛡️ Error Codes

| Code | Meaning                          |
|------|----------------------------------|
| 200  | Success                          |
| 201  | Resource created                 |
| 404  | Route not found                  |
| 422  | Validation error (see `errors`)  |
| 500  | Internal server error            |
# deploy
