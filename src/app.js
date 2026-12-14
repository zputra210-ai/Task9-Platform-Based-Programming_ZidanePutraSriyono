
import db from "./lib/database.js";

// DML: INSERT Penulis
function addAuthor() {
    const sql = `
        INSERT INTO Author (name, nationality)
        VALUES (?, ?)
    `;

    db.run(sql, ["Leila S. Chudori", "Indonesia"], function (err) {
        if (err) {
            console.error("Gagal menambahkan penulis:", err.message);
        } else {
            console.log("\nPenulis berhasil ditambahkan!");
            console.log("ID penulis:", this.lastID);
        }

        addBook();
    });
}

//DML: INSERT Buku
function addBook() {
    const findAuthorSQL = `
        SELECT id FROM Author
        WHERE name = ?
    `;

    db.get(findAuthorSQL, ["Leila S. Chudori"], (err, author) => {
        if (err) {
            console.error(err.message);
            getBooks();
            return;
        }

        if (!author) {
            console.log("Penulis tidak ditemukan.");
            getBooks();
            return;
        }

        const insertSQL = `
            INSERT INTO Book (title, genre, year, authorId)
            VALUES (?, ?, ?, ?)
        `;

        db.run(
            insertSQL,
            ["Laut Bercerita", "Novel", 2017, author.id],
            function (err) {
                if (err) {
                    console.error("Gagal menambahkan buku:", err.message);
                } else {
                    console.log("\nBuku berhasil ditambahkan!");
                    console.log("ID buku:", this.lastID);
                }

                getBooks();
            }
        );
    });
}

// DML: INSERT Buku dan Penulis
function getBooks() {
    const sql = `
        SELECT
            Book.id,
            Book.title,
            Book.genre,
            Book.year,
            Author.name AS author
        FROM Book
        INNER JOIN Author
            ON Book.authorId = Author.id
    `;

    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error("Gagal mengambil data:", err.message);
        } else {
            console.log("\nDaftar Buku:");
            console.table(rows);
        }

        updateBook();
    });
}

// DML: Update Buku
function updateBook() {
    const sql = `
        UPDATE Book
        SET genre = ?
        WHERE title = ?
    `;

    db.run(sql, ["Fiksi Sejarah", "Laut Bercerita"], function (err) {
        if (err) {
            console.error("Gagal memperbarui buku:", err.message);
        } else {
            console.log("\nJumlah buku diperbarui:", this.changes);
        }

        deleteBook();
    });
}

// DML: Update Buku
function deleteBook() {
    const sql = `
        DELETE FROM Book
        WHERE title = ?
    `;

    db.run(sql, ["Laut Bercerita"], function (err) {
        if (err) {
            console.error("Gagal menghapus buku:", err.message);
        } else {
            console.log("\nJumlah buku dihapus:", this.changes);
        }

        db.close();
    });
}

//Utama
console.log("SISTEM DATABASE PERPUSTAKAAN");
addAuthor();
