
const express = require("express");
const mysql = require("mysql2");

const app = express();

// MySQL connection
const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root"
});

con.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("MySQL connected successfully!");

    // Create database
    con.query("CREATE DATABASE IF NOT EXISTS student_db", (err) => {
        if (err) {
            console.log(err);
            return;
        }

        console.log("Database created successfully!");

        // Select database
        con.changeUser({ database: "student_db" }, (err) => {
            if (err) {
                console.log(err);
                return;
            }

            console.log("Selected student_db database.");

            // Create table
            const createTable = `
    CREATE TABLE IF NOT EXISTS students (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50),
        email VARCHAR(50),
        course VARCHAR(50)
    )
`;

            con.query(createTable, (err) => {
                if (err) {
                    console.log(err);
                    return;
                }

                console.log("Table created successfully!");

                // Start server
                app.listen(3000, () => {
                    console.log("Server running on port 3000");
                });
            });
        });
    });
});


// CREATE - Insert record
app.post("/insert", (req, res) => {

    const insertQuery = `
    INSERT INTO students (name, email, course)
    VALUES ('Abubacker', 'abubacker@gmail.com', 'MCA')
`;

    con.query(insertQuery, (err, result) => {
        if (err) {
            console.log(err);

            return res.status(500).send(err.message);
        }

        console.log("Record inserted successfully!");

        res.status(201).send("Record inserted successfully!");
    });
});


// READ - Display records
app.get("/display", (req, res) => {

    const selectQuery = "SELECT * FROM students";

    con.query(selectQuery, (err, result) => {
        if (err) {
            console.log(err);

            return res.status(500).send(err.message);
        }

        console.log(result);

        res.status(200).json(result);
    });
});


// UPDATE - Update record
app.put("/update", (req, res) => {

    const updateQuery = `
        UPDATE students
        SET name = 'Abubacker',
            email = 'abu@gmail.com',
            course = 'MCA'
        WHERE id = 1
    `;

    con.query(updateQuery, (err, result) => {
        if (err) {
            console.log(err);

            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send("Student not found!");
        }

        console.log("Record updated successfully!");

        res.status(200).send("Record updated successfully!");
    });
});


// DELETE - Delete record
app.delete("/delete", (req, res) => {

    const deleteQuery = `
        DELETE FROM students
        WHERE id = 1
    `;

    con.query(deleteQuery, (err, result) => {
        if (err) {
            console.log(err);

            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send("Student not found!");
        }

        console.log("Record deleted successfully!");

        res.status(200).send("Record deleted successfully!");
    });
});
