const pool = require('@/config/database');

class TaskModel {
  async findAll(limit, offset, filters = {}) {
    let query = 'SELECT * FROM tasks ';
    const conditions = [];
    const values = [];

    Object.entries(filters).map(([key, value]) => {
      if (value !== undefined && value !== null) {
        conditions.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (conditions.length > 0) {
      query += `where ${conditions.join(' and ')}`;
    }

    query += ' ORDER BY created_at limit ? offset ?';

    const [rows] = await pool.query(query, [...values, limit, offset]);
    return rows;
  }

  async count() {
    const [rows] = await pool.query('SELECT count(*) as total FROM tasks;');
    return rows[0].total;
  }

  async findOne(id) {
    const [rows] = await pool.query('SELECT * FROM tasks WHERE id = ?;', id);
    return rows[0];
  }

  async create(title, userId) {
    const [{ insertId }] = await pool.query(
      'INSERT INTO tasks (title, user_id) VALUES (?, ?);',
      [title, userId]
    );

    return insertId;
  }

  async update(id, { title, isCompleted }) {
    let query = 'UPDATE tasks SET title = ?';
    let params = [title];
    if (isCompleted === 0 || isCompleted === 1) {
      query += ', is_completed = ? ';
      params.push(isCompleted);
    }

    query += 'WHERE id = ?;';
    params.push(id);

    const [{ affectedRows }] = await pool.query(query, params);

    return affectedRows;
  }

  async destroy(id) {
    await pool.query('DELETE FROM tasks WHERE id = ?;', id);
    return null;
  }
}

module.exports = new TaskModel();
