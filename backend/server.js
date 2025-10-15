// -----------------------------
// Imports
// -----------------------------
import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// -----------------------------
// Path setup (absolute, not relative)
// -----------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "db", "maritime.db");
const SCHEMA_PATH = path.join(__dirname, "db", "schema.sql");

// -----------------------------
// Ensure DB directory exists
// -----------------------------
fs.mkdirSync(path.join(__dirname, "db"), { recursive: true });

// -----------------------------
// Connect to SQLite (auto-creates file if missing)
// -----------------------------
const db = new Database(DB_PATH);

// -----------------------------
// Load and apply schema (CREATE TABLE IF NOT EXISTS ...)
// -----------------------------
const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
db.exec(schema);

// -----------------------------
// Auto-seed if DB empty (idempotent)
// -----------------------------
const hasData = db.prepare("SELECT COUNT(*) AS c FROM Ship").get().c;
if (hasData === 0) {
  const company = db
    .prepare("INSERT INTO Company (name, contact_info) VALUES (?, ?)")
    .run("Oceanic Ltd", "contact@oceanic.com");

  db.prepare(
    "INSERT INTO Ship (name, status, company_id) VALUES (?, ?, ?)"
  ).run("Poseidon", "Docked", company.lastInsertRowid);

  console.log("✅ Seeded maritime.db with sample data");
}

// -----------------------------
// Express setup
// -----------------------------
const app = express();
app.use(cors({ origin: "http://localhost:4200" })); // Angular dev port
app.use(express.json());

// -----------------------------
// Health check
// -----------------------------
app.get("/", (req, res) => {
  res.json({ message: "Maritime API running" });
});

// -----------------------------
// SHIPS
// -----------------------------
app.get("/api/ships", (req, res) => {
  const rows = db
    .prepare(
      `SELECT s.ship_id, s.name, s.status, c.name AS company
       FROM Ship s
       LEFT JOIN Company c ON s.company_id = c.company_id`
    )
    .all();
  res.json(rows);
});

app.post("/api/ships", (req, res) => {
  const { name, status, company_id } = req.body;
  if (!name || !status)
    return res.status(400).json({ error: "Name and status are required" });

  const stmt = db.prepare(`
    INSERT INTO Ship (name, status, company_id)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(name, status, company_id || null);

  res.status(201).json({
    ship_id: info.lastInsertRowid,
    name,
    status,
    company_id: company_id || null
  });
});

app.delete("/api/ships/:id", (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM Ship WHERE ship_id = ?");
  const result = stmt.run(id);
  if (result.changes === 0) {
    return res.status(404).json({ error: "Ship not found" });
  }
  res.json({ message: "Ship deleted successfully", ship_id: id });
});


// -----------------------------
// COMPANIES
// -----------------------------
app.get("/api/companies", (req, res) => {
  const rows = db.prepare("SELECT * FROM Company").all();
  res.json(rows);
});

app.post("/api/companies", (req, res) => {
  const { name, contact_info } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });

  const info = db
    .prepare("INSERT INTO Company (name, contact_info) VALUES (?, ?)")
    .run(name, contact_info || null);
  res.status(201).json({ company_id: info.lastInsertRowid, name, contact_info });
});

app.delete("/api/companies/:id", (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM Company WHERE company_id = ?");
  const result = stmt.run(id);

  if(result.changes === 0){
     return res.status(404).json({ error: "Company not found"});
  }
   

  res.json({ message: "Company deleted", company_id: id});
});

// -----------------------------
// PORTS
// -----------------------------
app.get("/api/ports", (req, res) => {
  const rows = db.prepare("SELECT * FROM Port").all();
  res.json(rows);
});

app.post("/api/ports", (req, res) => {
  const { name, location } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });

  const stmt = db.prepare("INSERT INTO Port (name, location) VALUES (?, ?)");
  const info = stmt.run(name, location || null);

  res.status(201).json({ port_id: info.lastInsertRowid, name, location });
});

app.delete("/api/ports/:id", (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM Port WHERE port_id = ?");
  const result = stmt.run(id);

  if (result.changes === 0)
    return res.status(404).json({ error: "Port not found" });

  res.json({ message: "Port deleted", port_id: id });
});

// -----------------------------
// DOCK LOGS
// -----------------------------
app.get("/api/docklogs", (req, res) => {
  const rows = db
    .prepare(
      `SELECT l.log_id, s.name AS ship, p.name AS port,
              l.arrival_date, l.departure_date
       FROM DockLog l
       JOIN Ship s ON l.ship_id = s.ship_id
       JOIN Port p ON l.port_id = p.port_id`
    )
    .all();
  res.json(rows);
});

app.post("/api/docklogs", (req, res) => {
  const { ship_id, port_id, arrival_date, departure_date } = req.body;
  if (!ship_id || !port_id)
    return res.status(400).json({ error: "Missing ship or port ID" });

  const info = db
    .prepare(
      "INSERT INTO DockLog (ship_id, port_id, arrival_date, departure_date) VALUES (?, ?, ?, ?)"
    )
    .run(ship_id, port_id, arrival_date, departure_date);
  res.status(201).json({ log_id: info.lastInsertRowid });
});

app.delete("/api/docklogs/:id", (req,res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM DockLog WHERE log_id = ?");
  const result = stmt.run(id);

  if (result.changes === 0){
    return res.status(404).json({error: "Log not found"});
  }
  res.json({ message: "Dock Log deleted", log_id: id});
});

// -----------------------------
// Start server
// -----------------------------
const PORT = 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
