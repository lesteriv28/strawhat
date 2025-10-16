# 🏴‍☠️ StrawHat — Maritime Fleet Management (Angular 20 + Node/Express + SQLite)

A proof‑of‑concept **maritime operations** dashboard:
- **Frontend:** Angular 20 (standalone components, template‑driven forms)
- **Backend:** Node.js (Express) with **better‑sqlite3** (embedded SQL)
- **DB:** SQLite (relational; FK relationships between Ships, Companies, Ports, DockLogs)

The app demonstrates end‑to‑end CRUD, reactive UI refresh, and a clean dark UI with color‑coded sections.

---

## 🚀 Features

- **Ships:** list, add, delete; assign to a company; status (Docked / At Sea / Maintenance)
- **Companies:** list, add, delete; contact info
- **Ports:** list, add, delete; location
- **Dock Logs:** list, add, delete; joins Ship + Port; arrival/departure dates
- **Home Dashboard (/home):** 4 clickable cards (Ships, Companies, Ports, Dock Logs) with hover glow
- **Reactive updates:** UI refreshes after mutations via `BehaviorSubject` pattern
- **Modern Angular:** standalone components, `HttpClient`, `FormsModule`, `| async`

---

## 📂 Monorepo Layout

```
strawhat/
├─ backend/
│  ├─ server.js           # Express API + SQLite init (better-sqlite3)
│  ├─ db/
│  │  └─ schema.sql       # Relational schema (Company, Ship, Port, DockLog)
│  └─ package.json
└─ frontend/
   ├─ src/
   │  ├─ app/
   │  │  ├─ components/
   │  │  │  ├─ ships/
   │  │  │  ├─ companies/
   │  │  │  ├─ ports/
   │  │  │  └─ docklogs/
   │  │  ├─ services/
   │  │  ├─ layout/
   │  │  └─ ui/           # app-card (dashboard card wrapper)
   │  ├─ main.ts / index.html / styles.css
   └─ package.json
```

---

## ⚙️ Getting Started

### 1) Backend (Node/Express + SQLite)
```bash
cd backend
npm install          # installs express, cors, better-sqlite3, nodemon (dev)
npm start            # runs server on http://localhost:3000
```
- On first run, `server.js` creates `maritime.db` if missing and executes `db/schema.sql`.
- CORS is enabled for `http://localhost:4200` (Angular dev server).
- Optional demo data: `GET http://localhost:3000/api/seed`.

### 2) Frontend (Angular 20)
Use the **Angular CLI** to serve the app. Use your preferred package manager to install deps **(pnpm / yarn / npm)**. Examples:

```bash
cd frontend
# choose ONE of the following based on your environment:
pnpm install
# or
yarn install
# or
npm install

# serve with Angular CLI
ng serve            # runs on http://localhost:4200
```
> If `ng` is not found, install the CLI globally: `npm i -g @angular/cli` or use `pnpm dlx ng serve` / `npx ng serve`.

---

## 🔌 REST API (Backend)

| Method | Endpoint              | Purpose                              |
|-------:|-----------------------|--------------------------------------|
| GET    | `/api/ships`          | List ships (joined with company)     |
| POST   | `/api/ships`          | Add a ship                           |
| DELETE | `/api/ships/:id`      | Delete a ship                        |
| GET    | `/api/companies`      | List companies                       |
| POST   | `/api/companies`      | Add a company                        |
| DELETE | `/api/companies/:id`  | Delete a company                     |
| GET    | `/api/ports`          | List ports                           |
| POST   | `/api/ports`          | Add a port                           |
| DELETE | `/api/ports/:id`      | Delete a port                        |
| GET    | `/api/docklogs`       | List dock logs (join Ship + Port)    |
| POST   | `/api/docklogs`       | Add a dock log                       |
| DELETE | `/api/docklogs/:id`   | Delete a dock log                    |

**Notes**
- SQL is executed via `better-sqlite3`:
  - `.prepare(sql).all()` → SELECT (returns rows)
  - `.prepare(sql).run(params...)` → INSERT/DELETE/UPDATE (returns metadata)
- Schema uses AUTOINCREMENT integer PKs and FKs between entities.

---

## 🧠 Frontend Architecture (Angular 20)

- **Routing:** `/home`, `/ships`, `/companies`, `/ports`, `/docklogs`
- **Services:** `HttpClient` wrappers per entity (no UI logic inside)
- **Components:** one per entity; each owns a `BehaviorSubject<T[]>` for list state
- **Forms:** template‑driven (`FormsModule`) with minimal inline validation & disabled Save
- **UI:** dark theme via CSS variables; reusable `<app-card [hoverColor]>` on Home

**Example pattern (Ships):**
- `ships.ts` → loads list on `ngOnInit()`, toggles form, calls service
- `ship.service.ts` → `getShips()` / `addShip()` / `deleteShip()`
- Template → `*ngFor` to render table, `[(ngModel)]` for inputs, `| async` to read streams

---

## 🧪 Troubleshooting

**Frontend shows “Cannot GET /assets/.../ships.json”**  
→ The app uses the backend API, not a local JSON. Ensure calls point to `http://localhost:3000/api/...` and backend is running.

**CORS errors**  
→ Backend `server.js` must allow `origin: "http://localhost:4200"`. Restart backend after changes.

**Nothing appears in a table after adding**  
→ Confirm POST succeeds (check devtools Network). The component calls `loadX()` after POST to refresh the `BehaviorSubject` list.

**Nodemon not found**  
```bash
cd backend && npm install
npm start
```
This installs local `nodemon` and runs it via the `start` script.

**Angular CLI not found**  
Install globally (`npm i -g @angular/cli`) or run with `npx ng serve` / `pnpm dlx ng serve` / `yarn dlx ng serve`.

---

## 🗺️ Schema Overview (ER)

```
Company (company_id PK)
    └──< Ship (ship_id PK, company_id FK → Company.company_id)
Port (port_id PK)
    └──< DockLog (log_id PK, ship_id FK → Ship.ship_id, port_id FK → Port.port_id)
```

- Example join (used in API):
```sql
SELECT l.log_id, s.name AS ship, p.name AS port, l.arrival_date, l.departure_date
FROM DockLog l
JOIN Ship s  ON l.ship_id = s.ship_id
JOIN Port p  ON l.port_id  = p.port_id;
```

---

## 📦 Scripts

**Backend**
- `npm start` → dev server with nodemon (http://localhost:3000)

**Frontend**
- `ng serve` → dev server (http://localhost:4200)
- `ng build` → production build to `dist/`

> Use your package manager of choice (pnpm / yarn / npm) for dependency installation in `frontend/`.

---

## 📌 Notes

- Uses **standalone components** (Angular ≥15) — no `NgModule` boilerplate.
- Consistent CRUD pattern across all entities for maintainability.
- CSS variables for module colors: `--accent` (Ships), `--hollowpurp` (Companies), `--skyblue` (Ports), `--neon` (Dock Logs).

---

## 👤 Author

**Lester Ivan Pino Barragan**

Website: https://lesterpino.dev

GitHub:  https://github.com/lesteriv28