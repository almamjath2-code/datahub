const db = require('../config/database');

class Post {
  static async create(postData) {
    const { title, description, businessType, analysisGoal, requiredTools, dataType, skills, file_path, user_id } = postData;
    const sql = 'INSERT INTO posts (title, description, businessType, analysisGoal, requiredTools, dataType, skills, file_path, user_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
    return new Promise((resolve, reject) => {
      db.query(sql, [title, description, businessType, analysisGoal, requiredTools, dataType, skills, file_path, user_id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }

  static async findAll() {
    const sql = 'SELECT * FROM posts';
    return new Promise((resolve, reject) => {
      db.query(sql, (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }

  static async findById(id) {
    const sql = 'SELECT * FROM posts WHERE id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result[0]);
      });
    });
  }

  static async findByUserId(user_id) {
    const sql = 'SELECT * FROM posts WHERE user_id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [user_id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }

  static async delete(id) {
    const sql = 'DELETE FROM posts WHERE id = ?';
    return new Promise((resolve, reject) => {
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  }
}

module.exports = Post;