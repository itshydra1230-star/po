const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        id,
        train_number,
        train_name,
        origin AS origin_station,
        destination AS destination_station,
        departure_time,
        arrival_time,
        fare_first_class,
        fare_second_class,
        fare_third_class,
        capacity_first,
        capacity_second,
        capacity_third
      FROM trains
      ORDER BY train_number
    `);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching trains:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/stations', async (req, res) => {
  try {
    const [stations] = await pool.query(`
      SELECT DISTINCT origin AS station FROM trains
      UNION
      SELECT DISTINCT destination AS station FROM trains
      ORDER BY station ASC;
    `);
    res.json(stations.map((s) => s.station));
  } catch (err) {
    console.error('Error fetching stations:', err);
    res.status(500).json({ error: 'Failed to fetch stations' });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { origin, destination } = req.query;

    if (!origin || !destination) {
      return res.status(400).json({ error: 'Origin and destination are required' });
    }

    const q = `
      SELECT
        id,
        train_number,
        train_name,
        origin AS origin_station,
        destination AS destination_station,
        departure_time,
        arrival_time,
        fare_first_class,
        fare_second_class,
        fare_third_class,
        capacity_first,
        capacity_second,
        capacity_third
      FROM trains
      WHERE origin = ? AND destination = ?
      ORDER BY departure_time
    `;
    const [rows] = await pool.query(q, [origin, destination]);
    res.json(rows);
  } catch (err) {
    console.error('Error searching trains:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id/availability', async (req, res) => {
  try {
    const trainId = req.params.id;
    const date = req.query.date;

    const [trainRows] = await pool.query(
      `SELECT id, capacity_first, capacity_second, capacity_third FROM trains WHERE id = ?`,
      [trainId]
    );

    if (!trainRows.length) return res.status(404).json({ error: 'Train not found' });
    const train = trainRows[0];

    let booked = { first: 0, second: 0, third: 0 };
    if (date) {
      const [bookedRows] = await pool.query(
        `SELECT class_type, SUM(total_seats) AS seats
         FROM bookings
         WHERE train_id = ? AND travel_date = ? AND booking_status = 'confirmed'
         GROUP BY class_type`,
        [trainId, date]
      );

      bookedRows.forEach((r) => {
        if (r.class_type === '1st') booked.first = r.seats;
        if (r.class_type === '2nd') booked.second = r.seats;
        if (r.class_type === '3rd') booked.third = r.seats;
      });
    }

    const available = {
      first: Math.max(0, (train.capacity_first || 0) - (booked.first || 0)),
      second: Math.max(0, (train.capacity_second || 0) - (booked.second || 0)),
      third: Math.max(0, (train.capacity_third || 0) - (booked.third || 0)),
    };

    res.json({ available });
  } catch (err) {
    console.error('Error fetching availability:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
