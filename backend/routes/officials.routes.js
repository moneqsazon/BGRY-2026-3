// routes/officials.routes.js
const express = require('express');
const router = express.Router();
const { pool } = require('../config/db.config');
const { verifyToken } = require('../middleware/auth.middleware');

router.use(verifyToken);

// GET all officials
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM barangay_officials ORDER BY position_order ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch officials' });
  }
});

// GET single official by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM barangay_officials WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Official not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch official' });
  }
});

// CREATE new official
router.post('/', async (req, res) => {
  try {
    const { name, position } = req.body;
    if (!name || !position) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Get the highest position_order to add the new official at the end
    const [maxOrderResult] = await pool.query('SELECT MAX(position_order) as max_order FROM barangay_officials');
    const positionOrder = (maxOrderResult[0].max_order || 0) + 1;
    
    const [result] = await pool.query(
      'INSERT INTO barangay_officials (name, position, position_order) VALUES (?, ?, ?)',
      [name, position, positionOrder]
    );

    // NEW: Log the activity
    const logMessage = `Official "${name}" added as ${position}`;
    req.app.locals.logActivity('Official added', logMessage, 'Person', '#41644A');
    
    const [rows] = await pool.query('SELECT * FROM barangay_officials WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create official' });
  }
});

// UPDATE official
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, position } = req.body;
    
    const [result] = await pool.query(
      'UPDATE barangay_officials SET name = ?, position = ? WHERE id = ?',
      [name, position, id]
    );
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Official not found' });

    // NEW: Log the activity
    const logMessage = `Official "${name}" updated to ${position}`;
    req.app.locals.logActivity('Official updated', logMessage, 'Edit', '#41644A');
    
    const [rows] = await pool.query('SELECT * FROM barangay_officials WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update official' });
  }
});

// DELETE official
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // NEW: Get the official's name and position before deleting for the log message
    const [officialData] = await pool.query('SELECT name, position FROM barangay_officials WHERE id = ?', [id]);
    if (officialData.length === 0) {
      return res.status(404).json({ error: 'Official not found' });
    }

    const [result] = await pool.query('DELETE FROM barangay_officials WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Official not found' });

    // NEW: Log the activity
    const { name, position } = officialData[0];
    const logMessage = `Official "${name}" (${position}) deleted`;
    req.app.locals.logActivity('Official deleted', logMessage, 'Delete', '#41644A');

    res.json({ message: 'Official deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete official' });
  }
});

module.exports = router;