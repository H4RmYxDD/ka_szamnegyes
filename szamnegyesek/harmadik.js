const express = require("express");
const Database = require("better-sqlite3");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new Database("fours.db", { verbose: console.log });

db.exec(`
  CREATE TABLE IF NOT EXISTS fours (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    a INTEGER NOT NULL,
    b INTEGER NOT NULL,
    c INTEGER NOT NULL,
    d INTEGER NOT NULL,
    UNIQUE(a, b, c, d)
  )
`);

app.post("/fours", (req, res) => {
  const { numbers } = req.body;
  if (!Array.isArray(numbers) || numbers.length !== 4) {
    return res
      .status(400)
      .json({ error: "Invalid data – pontosan 4 szám kell" });
  }

  const [a, b, c, d] = numbers.map(Number);
  if (numbers.some(isNaN)) {
    return res.status(400).json({ error: "Érvénytelen szám(ok)" });
  }

  try {
    const stmt = db.prepare("INSERT INTO fours (a,b,c,d) VALUES (?,?,?,?)");
    const info = stmt.run(a, b, c, d);
    res.status(201).json({ id: info.lastInsertRowid, numbers: [a, b, c, d] });
  } catch (err) {
    if (err.code === "SQLITE_CONSTRAINT") {
      return res.status(400).json({ error: "Ez a számnégyes már létezik" });
    }
    res.status(500).json({ error: "Szerver hiba" });
  }
});

app.get("/fours", (req, res) => {
  const rows = db.prepare("SELECT * FROM fours ORDER BY id").all();
  res.json(rows.map((r) => ({ id: r.id, numbers: [r.a, r.b, r.c, r.d] })));
});

app.get("/fours/:id", (req, res) => {
  const row = db.prepare("SELECT * FROM fours WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Nem található" });
  res.json({ id: row.id, numbers: [row.a, row.b, row.c, row.d] });
});

app.listen(3000, () => console.log("Szerver fut: http://localhost:3000"));
