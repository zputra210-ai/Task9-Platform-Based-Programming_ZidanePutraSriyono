import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./dev.db", (err) => {
    if (err) {
        console.error("Koneksi database gagal:", err.message);
    } else {
        console.log("Berhasil terhubung ke database!");
    }
});

export default db;