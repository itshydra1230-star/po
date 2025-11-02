const express = require('express');
const pool = require('../db');
const { authMiddleware, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

// ✅ Middleware for all admin routes
router.use(authMiddleware, requireAdmin);

/**
 * 🔹 Get all bookings with user and train info
 */
router.get('/bookings', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        b.id AS booking_id,
        b.user_id,
        u.name AS user_name,
        u.email AS user_email,
        t.id AS train_id,
        t.train_number,
        t.train_name,
        t.origin AS origin_station,
        t.destination AS destination_station,
        b.travel_date,
        b.class_type,
        b.total_fare,
        b.total_seats,
        b.booking_status,
        b.booking_date
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      JOIN trains t ON b.train_id = t.id
      ORDER BY b.booking_date DESC
    `);

    res.json(rows);
  } catch (err) {
    console.error('Error fetching admin bookings:', err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

/**
 * 🔹 Get report - total bookings by class type
 */
router.get('/reports/bookings-by-class', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT class_type, COUNT(*) AS total_bookings, SUM(total_fare) AS total_revenue
      FROM bookings
      GROUP BY class_type
    `);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching bookings-by-class report:', err);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

/**
 * 🔹 Get report - total bookings by origin and destination
 */
router.get('/reports/places-by-class', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        t.origin AS origin_station,
        t.destination AS destination_station,
        COUNT(b.id) AS total_bookings
      FROM bookings b
      JOIN trains t ON b.train_id = t.id
      GROUP BY t.origin, t.destination
    `);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching places-by-class report:', err);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

/**
 * 🔹 Get total users, bookings, and revenue for dashboard
 */
router.get('/dashboard-stats', async (req, res) => {
  try {
    const [[userCount]] = await pool.query('SELECT COUNT(*) AS total_users FROM users');
    const [[bookingCount]] = await pool.query('SELECT COUNT(*) AS total_bookings FROM bookings');
    const [[revenue]] = await pool.query('SELECT COALESCE(SUM(total_fare), 0) AS total_revenue FROM bookings');

    res.json({
      total_users: userCount.total_users,
      total_bookings: bookingCount.total_bookings,
      total_revenue: revenue.total_revenue,
    });
  } catch (err) {
    console.error('Error fetching dashboard stats:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

module.exports = router;
