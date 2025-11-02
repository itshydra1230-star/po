-- run this to create database and tables for the railway system

CREATE DATABASE IF NOT EXISTS railway_system;
USE railway_system;

-- users table
CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- trains
CREATE TABLE IF NOT EXISTS trains (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  train_number VARCHAR(50) NOT NULL,
  train_name VARCHAR(255) NOT NULL,
  origin_station VARCHAR(255) NOT NULL,
  destination_station VARCHAR(255) NOT NULL,
  departure_time VARCHAR(20),
  arrival_time VARCHAR(20),
  fare_first_class DECIMAL(10,2) DEFAULT 0,
  fare_second_class DECIMAL(10,2) DEFAULT 0,
  fare_third_class DECIMAL(10,2) DEFAULT 0,
  capacity_first INT DEFAULT 0,
  capacity_second INT DEFAULT 0,
  capacity_third INT DEFAULT 0
);

-- bookings (one row per booking)
CREATE TABLE IF NOT EXISTS bookings (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  train_id BIGINT NOT NULL,
  travel_date DATE NOT NULL,
  class_type VARCHAR(20) NOT NULL,
  total_seats INT NOT NULL,
  total_fare DECIMAL(10,2) NOT NULL,
  booking_status VARCHAR(50) DEFAULT 'confirmed',
  payment_status VARCHAR(50) DEFAULT 'paid',
  booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (train_id) REFERENCES trains(id) ON DELETE CASCADE
);

-- passengers per booking
CREATE TABLE IF NOT EXISTS booking_passengers (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT NOT NULL,
  passenger_name VARCHAR(255) NOT NULL,
  age INT,
  gender VARCHAR(20),
  seat_number VARCHAR(50),
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- simple index for admin reports
CREATE INDEX idx_bookings_date ON bookings(travel_date);
