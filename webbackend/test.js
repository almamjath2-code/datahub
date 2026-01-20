require('dotenv').config();
const db = require('./config/database');

const sql = 'SELECT id, email, role FROM users';
db.query(sql, (err, result) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Users in database:', result);
  }
  process.exit();
});