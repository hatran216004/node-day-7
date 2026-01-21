const pool = require('@/config/database');

class UserModel {
  async create(email, hashPassword) {
    const [{ insertId }] = await pool.query(
      'insert into users (email, password) values (?, ?);',
      [email, hashPassword]
    );
    return insertId;
  }

  async findByEmail(email) {
    const [row] = await pool.query(
      'select id, email, password, created_at, updated_at from users where email = ?',
      [email]
    );
    return row[0];
  }

  async findById(id) {
    const [row] = await pool.query(
      'select id, email, created_at, updated_at from users where id = ?',
      [id]
    );
    return row[0];
  }

  async search(query) {
    const [rows] = await pool.query(
      'select id, email, created_at, updated_at from users where email like ?',
      [`%${query}%`]
    );
    return rows;
  }

  async markEmailAsVerified(userId) {
    const [{ affectedRows }] = await pool.query(
      'update users set email_verified_at = now() where id = ?',
      [userId]
    );
    return affectedRows;
  }

  async isEmailVerified(userId) {
    const [rows] = await pool.query(
      'select id from users where email_verified_at is not null and id = ?',
      [userId]
    );
    return rows?.[0]?.id;
  }

  async findPasswordById(userId) {
    const [row] = await pool.query('select password from users where id = ?', [
      userId
    ]);
    return row?.[0]?.password;
  }

  async updatePassword(newPassword, userId, passwordChangeAt) {
    const [{ affectedRows }] = await pool.query(
      'update users set password = ?, password_changed_at = ? where id = ?',
      [newPassword, passwordChangeAt, userId]
    );
    return affectedRows;
  }
}

module.exports = new UserModel();
