const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
 
const app = express();
app.use (express.json());
app.use(cors());
 
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`A szerver fut a http://localhost:${PORT} címen`);
});

const db = mysql.createConnection({
    host: "localhost",
    port: 3307,
    user: "root",
    password: "",
    database: "rock_zenekarok_70s"
});

db.connect((err) => {
    if (err) {
        console.log("Hiba:", err);
    } else {
        console.log("Sikeres kapcsolat");
    }
});

app.get("/api/zenekar", (req, res) => {

    const sql = `
        SELECT z.id, z.nev, s.stilus_neve, z.orszag, z.varos, z.aktiv_evek, z.tagok, z.legsikeresebb_album, z.kep_url
        FROM zenekarok z
        INNER JOIN stilusok s
        ON z.stilus_id = s.id`;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
});

app.get("/api/stilus", (req, res) => {

    const sql = `
        SELECT id, stilus_neve
        FROM stilusok
        ORDER BY stilus_neve`;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(200).json(result);
    });
});

app.post("/api/ujzenekar", (req, res) => {

    const {nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url} = req.body;

    const sql = `
        INSERT INTO zenekarok
        (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

    db.query(
        sql,
        [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Sikeres rögzítés",
                id: result.insertId
            });
        }
    );
});