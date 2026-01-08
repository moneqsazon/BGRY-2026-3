// routes/event.routes.js

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db.config');
const { verifyToken } = require('../middleware/auth.middleware');


router.use(verifyToken);

// GET all events
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM events ORDER BY date ASC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// GET single event by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Event not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// CREATE new event
router.post('/', async (req, res) => {
  try {
    const { title, date, time, type, location } = req.body;
    if (!title || !date || !time || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO events (title, date, time, type, location) VALUES (?, ?, ?, ?, ?)',
      [title, date, time, type, location || 'Barangay Hall']
    );

    // Log the activity (using the title variable that was already extracted)
    const logMessage = `Event "${title}" scheduled`;
    // Use req.app.locals.logActivity to access the function
    req.app.locals.logActivity('Event scheduled', logMessage, 'EventNote', '#41644A');
    
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// UPDATE event
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, date, time, type, location } = req.body;
    
    const [result] = await pool.query(
      'UPDATE events SET title = ?, date = ?, time = ?, type = ?, location = ? WHERE id = ?',
      [title, date, time, type, location || 'Barangay Hall', id]
    );
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Event not found' });
    
    // Log the activity
    const logMessage = `Event "${title}" updated`;
    req.app.locals.logActivity('Event updated', logMessage, 'Edit', '#41644A');
    
    const [rows] = await pool.query('SELECT * FROM events WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

// DELETE event
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get the event title before deleting for the log message
    const [eventData] = await pool.query('SELECT title FROM events WHERE id = ?', [id]);
    if (eventData.length === 0) return res.status(404).json({ error: 'Event not found' });
    
    const [result] = await pool.query('DELETE FROM events WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Event not found' });
    
    // Log the activity
    const logMessage = `Event "${eventData[0].title}" deleted`;
    req.app.locals.logActivity('Event deleted', logMessage, 'Delete', '#E9762B');
    
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

module.exports = router;