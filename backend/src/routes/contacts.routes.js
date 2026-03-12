const express = require('express');
const db = require('../database/db');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

// Liste contacts
router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM contacts');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Ajouter contact
router.post('/', auth, async (req, res) => {
  const { entity_type, entity_id, first_name, last_name } = req.body;
  try {
    const [result] = await db.execute(
      'INSERT INTO contacts (entity_type, entity_id, first_name, last_name) VALUES (?, ?, ?, ?)',
      [entity_type, entity_id, first_name, last_name]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
