const express = require('express');
const router = express.Router();
const pool = require('../db');
const { authMiddleware, requireAuth } = require('../middlewares/auth');

router.use(authMiddleware);

/**
 * ✅ BOOK A TRAIN
 */
router.post('/', requireAuth, async (req, res) => {
  try {
    const user = req.user;
    const { trainId, travelDate, classType, passengers } = req.body;

    if (!trainId || !travelDate || !classType || !Array.isArray(passengers) || passengers.length === 0) {
      return res.status(400).json({ error: 'Missing or invalid booking data' });
    }

    const [trainRows] = await pool.query('SELECT * FROM trains WHERE id = ?', [trainId]);
    if (!trainRows.length) return res.status(404).json({ error: 'Train not found' });
    const train = trainRows[0];

    let fare = 0;
    let capacityField = 'capacity_third';
    if (classType === '1st') {
      fare = parseFloat(train.fare_first_class || 0);
      capacityField = 'capacity_first';
    } else if (classType === '2nd') {
      fare = parseFloat(train.fare_second_class || 0);
      capacityField = 'capacity_second';
    } else {
      fare = parseFloat(train.fare_third_class || 0);
    }

    const [bookedRows] = await pool.query(
      `SELECT COALESCE(SUM(total_seats), 0) AS bookedSeats
       FROM bookings
       WHERE train_id = ? AND travel_date = ? AND class_type = ? AND booking_status = 'confirmed'`,
      [trainId, travelDate, classType]
    );

    const bookedSeats = bookedRows[0].bookedSeats || 0;
    const availableSeats = (train[capacityField] || 0) - bookedSeats;

    if (availableSeats < passengers.length) {
      return res.status(400).json({ error: 'Not enough seats available in selected class' });
    }

    const totalFare = fare * passengers.length;

    const [bookingResult] = await pool.query(
      `INSERT INTO bookings (user_id, train_id, travel_date, class_type, total_seats, total_fare, booking_status, booking_date)
       VALUES (?, ?, ?, ?, ?, ?, 'confirmed', NOW())`,
      [user.id, trainId, travelDate, classType, passengers.length, totalFare]
    );
    const bookingId = bookingResult.insertId;

    for (const p of passengers) {
      await pool.query(
        `INSERT INTO booking_passengers (booking_id, passenger_name, age, gender)
         VALUES (?, ?, ?, ?)`,
        [bookingId, p.name, p.age || null, p.gender || null]
      );
    }

    res.json({ success: true, bookingId, totalFare });
  } catch (err) {
    console.error('Booking create error:', err);
    res.status(500).json({ error: 'Server error during booking' });
  }
});

/**
 * ✅ GET USER BOOKING HISTORY
 */
router.get('/history', requireAuth, async (req, res) => {
  try {
    const user = req.user;
    const [bookings] = await pool.query(
      `SELECT b.*, 
              t.train_number, 
              t.train_name, 
              t.origin AS origin_station, 
              t.destination AS destination_station, 
              t.departure_time
       FROM bookings b
       JOIN trains t ON b.train_id = t.id
       WHERE b.user_id = ?
       ORDER BY b.booking_date DESC`,
      [user.id]
    );

    for (const booking of bookings) {
      const [passengers] = await pool.query(
        'SELECT passenger_name, age, gender FROM booking_passengers WHERE booking_id = ?',
        [booking.id]
      );
      booking.passengers = passengers;
    }

    res.json(bookings);
  } catch (err) {
    console.error('History fetch error:', err);
    res.status(500).json({ error: 'Server error fetching history' });
  }
});

/**
 * ✅ CANCEL BOOKING
 */
router.patch('/:id/cancel', requireAuth, async (req, res) => {
  try {
    const user = req.user;
    const bookingId = req.params.id;

    const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [bookingId]);
    if (!rows.length) return res.status(404).json({ error: 'Booking not found' });
    const booking = rows[0];

    if (booking.user_id !== user.id && user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Not your booking' });
    }

    await pool.query('UPDATE bookings SET booking_status = "cancelled" WHERE id = ?', [bookingId]);
    res.json({ success: true });
  } catch (err) {
    console.error('Cancel error:', err);
    res.status(500).json({ error: 'Server error while cancelling booking' });
  }
});

module.exports = router;
