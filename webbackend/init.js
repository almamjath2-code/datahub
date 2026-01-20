require('dotenv').config();
const db = require('./config/database');
const bcrypt = require('bcryptjs');

// Insert a test user
async function createTestUser() {
  const hashedPassword = await bcrypt.hash('password', 10);
  const sql = 'INSERT IGNORE INTO users (email, password, role) VALUES (?, ?, ?)';
  db.query(sql, ['test@test.com', hashedPassword, 'client'], (err, result) => {
    if (err) {
      console.error('Error creating test user:', err);
    } else {
      console.log('Test user created or already exists');
    }
    process.exit();
  });
}

createTestUser();