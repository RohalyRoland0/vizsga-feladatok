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
 
const connection = mysql.createConnection({
    host: "localhost",
    port: 3307,
    user: "root",
    password: "",
    database: "naprendszer"
});
 
connection.connect((err) => {
    if (err) {
        console.error("Hiba:", err);
        return;
    }
 
    console.log("Sikeres kapcsolat");
});
 
 
app.get("/api/bolygok", (req, res) => {
 
    const sql = `SELECT * FROM bolygok`;
 
    connection.query(sql, (err, result) => {
 
        if (err) {
            console.log(err);
       
            return res.status(500).json({
                error: err.message
            });
        }
 
        res.status(200).json(result);
    });
});
 
app.delete("/api/torles/:id", (req, res) => {

    const sql = "DELETE FROM bolygok WHERE bolygo_id = ?";

    connection.query(
        sql,
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: "Adatbázis hiba történt."
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Nincs ilyen bolygó az adatbázisban."
                });
            }

            res.status(200).json({
                message: "Sikeres törlés!",
                result
            });
        }
    );
});
 
app.post("/api/ujbolygo", (req, res) => {

    const {neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras} = req.body;

    const sql = `
        INSERT INTO bolygok
        (
            neve,
            tipus_id,
            tomeg,
            egyenlitori_sugar,
            holdak_szama,
            nap_tavolsag,
            fold_tavolsag,
            leiras
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
 
    connection.query(
        sql,
        [neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras],
        (err, result) => {
 
            if (err) {
                return res.status(500).json({
                    error: "Adatbázis hiba történt."
                });
            }
 
            res.status(201).json({
                message: "Sikeres beszúrás",
                result: result
            });
 
            if (!req.body.neve || req.body.neve.trim() === "") {
                return res.status(400).json({
                    error: "A név megadása kötelező"
                });
            }
        }
    );
});

app.get("/api/tipusok", (req, res) => {

    const sql = "SELECT * FROM bolygo_tipusok";

    connection.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(200).json(result);
    });

});