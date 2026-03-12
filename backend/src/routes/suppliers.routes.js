const express = require('express');
const db = require('../database/db');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

// Liste fournisseurs
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM suppliers');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Ajouter un fournisseur
router.post('/', auth, async (req, res) => {
  const { company_name, email, phone } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO suppliers (company_name, email, phone) VALUES (?, ?, ?)',
      [company_name, email, phone]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
