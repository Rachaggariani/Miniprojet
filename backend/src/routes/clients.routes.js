const express = require('express');
const db = require('../database/db');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

// Liste clients
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM clients');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Ajouter un client
router.post('/', auth, async (req, res) => {
  const { company_name, email, phone } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO clients (company_name, email, phone) VALUES (?, ?, ?)',
      [company_name, email, phone]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Détails client
router.get('/:id', auth, async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.execute('SELECT * FROM clients WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Client not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
