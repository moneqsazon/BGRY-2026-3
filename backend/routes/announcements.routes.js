// routes/announcements.routes.js

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db.config');
const { verifyToken } = require('../middleware/auth.middleware');

router.use(verifyToken);

// GET all announcements
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM announcements ORDER BY date DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch announcements' });
  }
});

// GET single announcement by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM announcements WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Announcement not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch announcement' });
  }
});

// CREATE new announcement
router.post('/', async (req, res) => {
  try {
    const { title, content, type, date } = req.body;
    if (!title || !content || !type || !date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO announcements (title, content, type, date) VALUES (?, ?, ?, ?)',
      [title, content, type, date]
    );

    // NEW: Log the activity
    const logMessage = `Announcement "${title}" created`;
    req.app.locals.logActivity('Announcement created', logMessage, 'Campaign', '#E9762B');
    
    const [rows] = await pool.query('SELECT * FROM announcements WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create announcement' });
  }
});

// UPDATE announcement
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, type, date } = req.body;
    
    const [result] = await pool.query(
      'UPDATE announcements SET title = ?, content = ?, type = ?, date = ? WHERE id = ?',
      [title, content, type, date, id]
    );
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Announcement not found' });
    
    // NEW: Log the activity
    const logMessage = `Announcement "${title}" updated`;
    req.app.locals.logActivity('Announcement updated', logMessage, 'Edit', '#E9762B');
    
    const [rows] = await pool.query('SELECT * FROM announcements WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update announcement' });
  }
});

// DELETE announcement
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // NEW: Get the announcement title before deleting for the log message
    const [announcementData] = await pool.query('SELECT title FROM announcements WHERE id = ?', [id]);
    if (announcementData.length === 0) return res.status(404).json({ error: 'Announcement not found' });
    
    const [result] = await pool.query('DELETE FROM announcements WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Announcement not found' });
    
    // NEW: Log the activity
    const logMessage = `Announcement "${announcementData[0].title}" deleted`;
    req.app.locals.logActivity('Announcement deleted', logMessage, 'Delete', '#E9762B');
    
    res.json({ message: 'Announcement deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete announcement' });
  }
});

module.exports = router;