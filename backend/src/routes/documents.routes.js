const express = require('express');
const multer = require('multer');
const auth = require('../middleware/auth.middleware');
const db = require('../database/db');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Upload fichier
router.post('/', auth, upload.single('file'), async (req, res) => {
  const { entity_type, entity_id } = req.body;
  const file = req.file;
  const userId = req.user.id;

  if (!file) return res.status(400).json({ message: 'No file uploaded' });

  try {
    const [result] = await db.execute(
      `INSERT INTO documents
      (entity_type, entity_id, filename, original_name, file_path, file_size, mime_type, uploaded_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [entity_type, entity_id, file.filename, file.originalname, file.path, file.size, file.mimetype, userId]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
