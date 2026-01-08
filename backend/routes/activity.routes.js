// routes/activity.routes.js

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db.config');
const { verifyToken } = require('../middleware/auth.middleware');

router.use(verifyToken);

// GET recent activities
router.get('/recent', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM activity_log ORDER BY time DESC LIMIT 10'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recent activities' });
  }
});

// POST a new activity (this will be called by other routes)
const logActivity = async (action, detail, iconName, color) => {
  try {
    await pool.query(
      'INSERT INTO activity_log (action, detail, icon_name, color) VALUES (?, ?, ?, ?)',
      [action, detail, iconName, color]
    );
  } catch (err) {
    console.error('Failed to log activity:', err);
  }
};

// Export the router and the helper function
module.exports = { router, logActivity };