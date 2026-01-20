const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.log('MySQL connection failed:', err.message);
    console.log('Server starting without database connection');
  } else {
    console.log('MySQL connected');
  }
});

module.exports = db;