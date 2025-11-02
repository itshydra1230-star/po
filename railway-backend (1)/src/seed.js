/**
 * Seed script: connect to DB, create sample trains and an admin user.
 * Run: node src/seed.js
 */

require('dotenv').config();
const pool = require('./db');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    console.log('Seeding sample data...');
    // sample trains
    const trains = [
      ['12345', 'Sunrise Express', 'Kolkata', 'New Delhi', '06:00', '22:00', 1500, 900, 400, 50, 200, 300],
      ['54321', 'Coastal Rider', 'Mumbai', 'Chennai', '08:30', '20:30', 1200, 700, 300, 30, 150, 200],
      ['11111', 'Midland Special', 'Bangalore', 'Hyderabad', '09:00', '14:00', 800, 500, 200, 20, 100, 150]
    ];

    for (const t of trains) {
      const [rows] = await pool.query('SELECT id FROM trains WHERE train_number = ?', [t[0]]);
      if (!rows.length) {
        await pool.query(`INSERT INTO trains (train_number, train_name, origin_station, destination_station, departure_time, arrival_time, fare_first_class, fare_second_class, fare_third_class, capacity_first, capacity_second, capacity_third) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, t);
      }
    }

    // create admin user if not exists
    const adminEmail = 'admin@railway.com';
    const adminPass = 'admin123';
    const [u] = await pool.query('SELECT id FROM users WHERE email = ?', [adminEmail]);
    if (!u.length) {
      const hashed = await bcrypt.hash(adminPass, 10);
      await pool.query('INSERT INTO users (email, password, full_name, role) VALUES (?, ?, ?, ?)', [adminEmail, hashed, 'Admin User', 'admin']);
      console.log('Admin user created:', adminEmail, 'password:', adminPass);
    } else {
      console.log('Admin exists, skipping creation');
    }

    console.log('Seeding finished');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
