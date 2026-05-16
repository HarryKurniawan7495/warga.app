const db = require('../config/db');
const schemas = require('../models/entitySchemas');

function getSchema(entity) {
  return schemas[entity];
}

async function getAll(req, res) {
  const { entity } = req.params;
  const schema = getSchema(entity);
  if (!schema) return res.status(400).json({ error: 'Resource tidak valid.' });

  try {
    const [rows] = await db.query(`SELECT * FROM \`${schema.table}\` ORDER BY id DESC`);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal membaca data.' });
  }
}

async function getById(req, res) {
  const { entity, id } = req.params;
  const schema = getSchema(entity);
  if (!schema) return res.status(400).json({ error: 'Resource tidak valid.' });

  try {
    const [rows] = await db.query(`SELECT * FROM \`${schema.table}\` WHERE id = ?`, [id]);
    if (!rows.length) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal membaca data.' });
  }
}

async function create(req, res) {
  const { entity } = req.params;
  const schema = getSchema(entity);
  if (!schema) return res.status(400).json({ error: 'Resource tidak valid.' });

  const payload = req.body || {};
  const fields = Object.keys(payload).filter((key) => schema.allowedFields.includes(key));
  if (!fields.length) return res.status(400).json({ error: 'Tidak ada field yang valid untuk disimpan.' });

  const missing = schema.requiredFields.filter((field) => payload[field] === undefined || payload[field] === null || payload[field] === '');
  if (missing.length) {
    return res.status(400).json({ error: 'Field wajib tidak lengkap.', missing });
  }

  const values = fields.map((field) => payload[field]);
  const placeholders = fields.map(() => '?').join(', ');

  try {
    const [result] = await db.query(
      `INSERT INTO \`${schema.table}\` (${fields.map((field) => `\`${field}\``).join(', ')}) VALUES (${placeholders})`,
      values
    );
    const [rows] = await db.query(`SELECT * FROM \`${schema.table}\` WHERE id = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Duplikat data. Pastikan value unik seperti NIK belum terdaftar.', details: error.sqlMessage });
    }
    return res.status(500).json({ error: 'Gagal menyimpan data.', details: error.message });
  }
}

async function update(req, res) {
  const { entity, id } = req.params;
  const schema = getSchema(entity);
  if (!schema) return res.status(400).json({ error: 'Resource tidak valid.' });

  const payload = req.body || {};
  const fields = Object.keys(payload).filter((key) => schema.allowedFields.includes(key));
  if (!fields.length) return res.status(400).json({ error: 'Tidak ada field yang valid untuk diupdate.' });

  const values = fields.map((field) => payload[field]);
  values.push(id);

  try {
    const [result] = await db.query(
      `UPDATE \`${schema.table}\` SET ${fields.map((field) => `\`${field}\` = ?`).join(', ')} WHERE id = ?`,
      values
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    const [rows] = await db.query(`SELECT * FROM \`${schema.table}\` WHERE id = ?`, [id]);
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengupdate data.' });
  }
}

async function remove(req, res) {
  const { entity, id } = req.params;
  const schema = getSchema(entity);
  if (!schema) return res.status(400).json({ error: 'Resource tidak valid.' });

  try {
    const [result] = await db.query(`DELETE FROM \`${schema.table}\` WHERE id = ?`, [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Data tidak ditemukan.' });
    res.json({ message: 'Data berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menghapus data.' });
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
