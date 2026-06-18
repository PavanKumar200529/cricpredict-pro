# 🏏 CricPredict Pro — Cricket Analytics & DLS Predictor

A full-stack cricket analytics web application with **DLS (Duckworth-Lewis-Stern) target prediction**, real-time venue insights, admin management, and live match analysis.

![CricPredict Pro](https://img.shields.io/badge/Cricket-Analytics-blue?style=for-the-badge&logo=cricket)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-green?style=for-the-badge&logo=spring)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite)

---

## 🚀 Features

- **📊 Dashboard** — Live match setup, innings state, weather simulation & AI prediction insights
- **🧮 DLS Calculator** — First/second innings interruption handling with revised target calculation
- **🏟️ Venue Insights** — Per-ground statistics, head-to-head team comparisons, win probability charts
- **🔧 Admin Panel** — Prediction history, match statistics, team & ground management

---

## 🗂️ Project Structure

```
/
├── frontend/     # React + Vite + Tailwind CSS frontend (port 5175)
└── backend/      # Spring Boot REST API backend (port 8080)
```

---

## ⚙️ Tech Stack

| Layer     | Tech                              |
|-----------|-----------------------------------|
| Frontend  | React 19, Vite 8, Tailwind CSS 4, Recharts, Framer Motion |
| Backend   | Spring Boot 3, Spring Data JPA, H2 (in-memory DB) |
| Build     | Maven (backend), npm (frontend)   |

---

## 🏃 Running Locally

### Prerequisites
- Java 17+
- Node.js 18+
- Maven (or use the included `mvnw` wrapper)

### 1. Start the Backend

```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
# H2 console: http://localhost:8080/h2-console
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5175
```

### 3. Open in Browser

| Page           | URL                              |
|----------------|----------------------------------|
| Dashboard      | http://localhost:5175/           |
| DLS Calculator | http://localhost:5175/dls        |
| Venue Insights | http://localhost:5175/venues     |
| Admin Panel    | http://localhost:5175/admin      |

---

## 📡 API Endpoints

Base URL: `http://localhost:8080/api`

| Method | Endpoint                  | Description                     |
|--------|---------------------------|---------------------------------|
| GET    | `/api/teams`              | List all teams                  |
| GET    | `/api/venues`             | List all venues                 |
| GET    | `/api/dls/calculate`      | Calculate DLS revised target    |
| POST   | `/api/predictions`        | Submit match prediction         |
| GET    | `/api/admin/stats`        | Admin dashboard statistics      |

---

## 📄 License

MIT © 2024 CricPredict Pro
