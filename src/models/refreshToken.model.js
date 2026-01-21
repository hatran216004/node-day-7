const pool = require('@/config/database');

class RefreshTokenModel {
  async create({ userId, token, expiresAt }) {
    const [{ insertId }] = await pool.query(
      'insert into refresh_tokens (user_id, token, expires_at) values (?, ?, ?)',
      [userId, token, expiresAt]
    );
    return insertId;
  }

  async findValidRefreshTokenByToken(token) {
    const [rows] = await pool.query(
      'select user_id from refresh_tokens where token = ? and expires_at >= ? and revoked_at is null',
      [token, new Date()]
    );

    return rows[0]?.user_id;
  }

  async revoke(token) {
    const [{ affectedRows }] = await pool.query(
      'update refresh_tokens set revoked_at = ? where token = ?',
      [new Date(), token]
    );
    return affectedRows;
  }
}

module.exports = new RefreshTokenModel();
