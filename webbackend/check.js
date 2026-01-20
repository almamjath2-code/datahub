require('dotenv').config();
const db = require('./config/database');
const bcrypt = require('bcryptjs');

async function checkUser() {
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, ['test@test.com'], async (err, result) => {
    if (err) {
      console.error('Error:', err);
    } else if (result.length === 0) {
      console.log('User not found');
    } else {
      const user = result[0];
      console.log('User found:', user.email, user.role);
      const isValid = await bcrypt.compare('password', user.password);
      console.log('Password valid:', isValid);
    }
    process.exit();
  });
}

checkUser();