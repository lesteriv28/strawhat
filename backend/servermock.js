//imports
import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import fs from "fs";


//checks if file exists, creates one if it doesnt
if (!fs.existsSync("maritime.db")) {
  fs.writeFileSync("maritime.db", "");
}

//connect db
const db = new Database("maritime.db");
//load & execute schema
const schema = fs.readFileSync("./db/schema.sql", "utf8");
db.exec(schema);

//app setup
const app = express(); //creates main http server instance
app.use(cors({ origin: "http://localhost:4200" })); //allows cross-origin request fron Ng
app.use(express.json()); // parses incoming JSON

app.get("/", (req, res) => {
  res.json({ message: "Maritime API running" });
});


// GET request
app.get("/api/seed", (req, res) => {
  //insert company record
  const company = db.prepare( //prepares sql statement for execution
    "INSERT INTO Company (name, contact_info) VALUES (?, ?)"
  ).run("Oceanic Ltd", "contact@oceanic.com"); //executes sql with given parameters
  
  //insert ship record
  db.prepare(
    "INSERT INTO Ship (name, status, company_id) VALUES (?, ?, ?)"
  ).run("Poseidon", "Docked", company.lastInsertRowid);

  res.json({ message: "Seeded sample data" }); //sends a JSON response to client
});

// GET request for ships
app.get("/api/ships", (req, res) => {
  //run a select query that pulls ship data
  const rows = db
    .prepare(
      `SELECT s.ship_id, s.name, s.status, c.name AS company
       FROM Ship s
       LEFT JOIN Company c ON s.company_id = c.company_id`
    )
    .all(); 
  res.json(rows);
});


// --- Companies ---
app.get("/api/companies", (req, res) => {
  const rows = db.prepare("SELECT * FROM Company").all();
  res.json(rows);
});

app.post("/api/companies", (req, res) => {
  const { name, contact_info } = req.body;
  if (!name) return res.status(400).json({ error: "Name required" });

  const stmt = db.prepare("INSERT INTO Company (name, contact_info) VALUES (?, ?)");
  const info = stmt.run(name, contact_info || null);

  res.status(201).json({ company_id: info.lastInsertRowid, name, contact_info });
});




// --- Ports ---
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



// --- Dock Logs ---
app.get("/api/docklogs", (req, res) => {
  const rows = db
    .prepare(`
      SELECT l.log_id, s.name AS ship, p.name AS port,
             l.arrival_date, l.departure_date
      FROM DockLog l
      JOIN Ship s ON l.ship_id = s.ship_id
      JOIN Port p ON l.port_id = p.port_id
    `)
    .all();
  res.json(rows);
});

app.post("/api/docklogs", (req, res) => {
  const { ship_id, port_id, arrival_date, departure_date } = req.body;
  if (!ship_id || !port_id) return res.status(400).json({ error: "Missing IDs" });

  const stmt = db.prepare(`
    INSERT INTO DockLog (ship_id, port_id, arrival_date, departure_date)
    VALUES (?, ?, ?, ?)
  `);
  const info = stmt.run(ship_id, port_id, arrival_date, departure_date);
  res.status(201).json({ log_id: info.lastInsertRowid });
});


//start an HTTP listener on PORT 
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

