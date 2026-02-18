const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'testdb1'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed');
    } else {
        console.log('Connected to MySQL');
    }
});

// Insert user
app.post('/add-user', (req, res) => {
    const { name, email } = req.body;

    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    db.query(sql, [name, email], (err, result) => {
        if (err) {
            res.status(500).send('Error inserting data');
        } else {
            res.send('User added successfully');
        }
    });
});

// Get users
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            res.status(500).send('Error fetching data');
        } else {
            res.json(results);
        }
    });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});