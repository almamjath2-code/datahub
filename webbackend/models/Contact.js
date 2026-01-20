const db = require('../config/database');

class Contact {
  static async findAll() {
    const sql = 'SELECT * FROM contacts';
    return new Promise((resolve, reject) => {
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }
}

module.exports = Contact;