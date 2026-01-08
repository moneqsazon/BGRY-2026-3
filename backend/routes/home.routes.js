// routes/home.routes.js
const express = require('express');
const router = express.Router();
const { pool } = require('../config/db.config');
const { verifyToken } = require('../middleware/auth.middleware');

// Apply authentication middleware to all routes
router.use(verifyToken);

// Helper function to calculate percentage change
const calculateChange = (current, previous) => {
  if (previous === 0) {
    return current > 0 ? { value: 100, type: 'increase' } : { value: 0, type: 'neutral' };
  }
  const changeValue = ((current - previous) / previous) * 100;
  return {
    value: Math.abs(changeValue).toFixed(1), // Get absolute value and round to 1 decimal
    type: changeValue > 0 ? 'increase' : changeValue < 0 ? 'decrease' : 'neutral'
  };
};

// GET dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    // --- RESIDENTS ---
    const [currentResidents] = await pool.query(
      'SELECT COUNT(*) as count FROM residents WHERE MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())'
    );
    const [previousResidents] = await pool.query(
      'SELECT COUNT(*) as count FROM residents WHERE MONTH(created_at) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH) AND YEAR(created_at) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)'
    );
    const residentsChange = calculateChange(currentResidents[0].count, previousResidents[0].count);

    // --- CERTIFICATES ---
    const [currentCertificates] = await pool.query(
      'SELECT COUNT(*) as count FROM certificates WHERE MONTH(timestap) = MONTH(CURRENT_DATE()) AND YEAR(timestap) = YEAR(CURRENT_DATE())'
    );
    const [previousCertificates] = await pool.query(
      'SELECT COUNT(*) as count FROM certificates WHERE MONTH(timestap) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH) AND YEAR(timestap) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)'
    );
    const certificatesChange = calculateChange(currentCertificates[0].count, previousCertificates[0].count);

    // --- SENIOR CITIZENS (New this month vs last month) ---
    const [currentSeniors] = await pool.query(
      "SELECT COUNT(*) as count FROM residents WHERE age >= 60 AND MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())"
    );
    const [previousSeniors] = await pool.query(
      "SELECT COUNT(*) as count FROM residents WHERE age >= 60 AND MONTH(created_at) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH) AND YEAR(created_at) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)"
    );
    const seniorsChange = calculateChange(currentSeniors[0].count, previousSeniors[0].count);

    // --- YOUTH (New this month vs last month) ---
    const [currentYouth] = await pool.query(
      "SELECT COUNT(*) as count FROM residents WHERE age <= 18 AND MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())"
    );
    const [previousYouth] = await pool.query(
      "SELECT COUNT(*) as count FROM residents WHERE age <= 18 AND MONTH(created_at) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH) AND YEAR(created_at) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)"
    );
    const youthChange = calculateChange(currentYouth[0].count, previousYouth[0].count);

    // --- SOLO PARENTS (New this month vs last month) ---
    const [currentSoloParents] = await pool.query(
      'SELECT COUNT(DISTINCT resident_id) as count FROM solo_parent_records WHERE is_active = 1 AND MONTH(date_created) = MONTH(CURRENT_DATE()) AND YEAR(date_created) = YEAR(CURRENT_DATE())'
    );
    const [previousSoloParents] = await pool.query(
      'SELECT COUNT(DISTINCT resident_id) as count FROM solo_parent_records WHERE is_active = 1 AND MONTH(date_created) = MONTH(CURRENT_DATE() - INTERVAL 1 MONTH) AND YEAR(date_created) = YEAR(CURRENT_DATE() - INTERVAL 1 MONTH)'
    );
    const soloParentsChange = calculateChange(currentSoloParents[0].count, previousSoloParents[0].count);

    // --- TOTAL COUNTS (for the main card numbers) ---
    const [totalResidents] = await pool.query('SELECT COUNT(*) as count FROM residents');
    const [totalCertificates] = await pool.query('SELECT COUNT(*) as count FROM certificates');
    const [totalSeniors] = await pool.query('SELECT COUNT(*) as count FROM residents WHERE age >= 60');
    const [totalYouth] = await pool.query('SELECT COUNT(*) as count FROM residents WHERE age <= 18');
    const [totalSoloParents] = await pool.query('SELECT COUNT(DISTINCT resident_id) as count FROM solo_parent_records WHERE is_active = 1');

    res.json({
      residents: { count: totalResidents[0].count, change: residentsChange },
      households: { count: 0, change: { value: 0, type: 'neutral' } },
      certificates: { count: totalCertificates[0].count, change: certificatesChange },
      healthCheckups: { count: 0, change: { value: 0, type: 'neutral' } },
      demographics: {
        seniorCitizens: { count: totalSeniors[0].count, change: seniorsChange },
        soloParents: { count: totalSoloParents[0].count, change: soloParentsChange },
        youth: { count: totalYouth[0].count, change: youthChange },
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
});

module.exports = router;