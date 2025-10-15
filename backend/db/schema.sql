CREATE TABLE IF NOT EXISTS Company (
  company_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  contact_info TEXT
);

CREATE TABLE IF NOT EXISTS Ship (
  ship_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  status TEXT,
  company_id INTEGER,
  FOREIGN KEY (company_id) REFERENCES Company(company_id)
);

CREATE TABLE IF NOT EXISTS Port (
  port_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  location TEXT
);

CREATE TABLE IF NOT EXISTS DockLog (
  log_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ship_id INTEGER,
  port_id INTEGER,
  arrival_date TEXT,
  departure_date TEXT,
  FOREIGN KEY (ship_id) REFERENCES Ship(ship_id),
  FOREIGN KEY (port_id) REFERENCES Port(port_id)
);
