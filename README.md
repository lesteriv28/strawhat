# 🏴‍☠️ StrawHat — Maritime Fleet Management (Angular + Node + SQLite)

A proof-of-concept **maritime operations management** platform built with  
**Angular 20** on the frontend and **Node.js (Express + better-sqlite3)** on the backend.  

This project demonstrates CRUD operations, reactive data handling, and a simple, cohesive UI — designed for clarity and consistency between ships, companies, ports, and dock logs.

---

## Project Overview

**StrawHat** simulates a lightweight fleet management dashboard.  
Users can manage:
- **Ships** — track vessel name, status, and assigned company.  
- **Companies** — add or remove registered shipping companies.  
- **Ports** — manage port locations.  
- **Dock Logs** — record ship arrivals and departures at ports.

Each section integrates with the backend through RESTful endpoints and is displayed via Angular standalone components, styled for a cohesive dashboard experience.

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Frontend** | Angular 20 (standalone components) | UI and routing |
| **Backend** | Node.js + Express | REST API |
| **Database** | better-sqlite3 | Embedded SQL storage |
| **Language** | TypeScript (frontend + backend) | Static typing and consistency |
| **Styling** | CSS3 variables, grid layout | Consistent themed UI |
| **Dev Tools** | Nodemon / npm scripts | Auto-reload and local dev |

---

## Folder Structure

```
strawhat/
├── backend/
│   ├── server.js          # Express backend (API + DB init)
│   ├── db/schema.sql      # SQLite schema for tables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── ships/
    │   │   │   ├── companies/
    │   │   │   ├── ports/
    │   │   │   └── docklogs/
    │   │   ├── services/
    │   │   ├── layout/
    │   │   └── ui/
    │   └── styles.css
    └── package.json
```

---

## Installation & Setup

### Backend

```bash
cd backend
npm install
npm start
```

This will:
- Install `express`, `cors`, and `better-sqlite3`.
- Initialize `maritime.db` using `/db/schema.sql`.
- Start the server on **http://localhost:3000**.

> The backend automatically seeds initial demo data when `/api/seed` is accessed.

---

### Frontend

```bash
cd frontend
npm install
npm start
```

This will:
- Start Angular’s dev server on **http://localhost:4200**.
- Automatically connect to the backend’s REST API.

---

## Core Features

### Ships
- View, add, and delete ships.
- Assign company and status (Docked, At Sea, Under Maintenance).
- Dynamic refresh via `BehaviorSubject` for real-time UI updates.

### Companies
- Manage shipping companies (name + contact info).
- Inline form with validation and live table updates.

### Ports
- Add or remove port locations.
- Automatically refresh list after operations.

### Dock Logs
- Record ship arrival/departure times.
- Join operations with ships and ports.
- Reactive table updates after creation.

---

## API Endpoints

| Method | Endpoint | Description |
|---------|-----------|-------------|
| **GET** | `/api/ships` | Fetch all ships |
| **POST** | `/api/ships` | Add new ship |
| **DELETE** | `/api/ships/:id` | Delete ship by ID |
| **GET** | `/api/companies` | Fetch all companies |
| **POST** | `/api/companies` | Add new company |
| **DELETE** | `/api/companies/:id` | Delete company |
| **GET** | `/api/ports` | Fetch all ports |
| **POST** | `/api/ports` | Add new port |
| **DELETE** | `/api/ports/:id` | Delete port |
| **GET** | `/api/docklogs` | Fetch all dock logs |
| **POST** | `/api/docklogs` | Add new dock log |

---

## Development Notes

- **BehaviorSubject** is used in each Angular component for immediate UI updates without reloading.
- Forms use `FormsModule` and minimal inline validation for simplicity.
- The SQLite schema auto-initializes if missing — ensuring consistent startup.
- CORS enabled between `localhost:4200` (Angular) and `localhost:3000` (Express).

---

## Future Improvements

- Inline editing for existing entries.
- Pagination for large data sets.
- User authentication (JWT).
- Persistent filtering and search.
- Improved UI polish and animations inspired by [josuegarza.dev](https://josuegarza.dev).

---

## Author

**Lester Ivan Pino Barragan**  
[🌐 lesterpino.dev](https://lesterpino.dev) | [GitHub @lesteriv28](https://github.com/lesteriv28)

---

> _Built as a full-stack proof of concept blending embedded-style clarity with modern frontend UX._