const pool = require('@/config/database');

class RevokedTokenModel {
  async revoke(userId, token) {
    const [{ insertId }] = await pool.query(
      'insert into revoked_tokens (user_id, token) values (?, ?)',
      [userId, token]
    );
    return insertId;
  }

  async findByToken(token) {
    const [row] = await pool.query(
      'select id from revoked_tokens where token = ?',
      [token]
    );

    return row[0]?.id;
  }
}

module.exports = new RevokedTokenModel();
