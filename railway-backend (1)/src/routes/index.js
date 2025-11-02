const express = require('express');
const router = express.Router();

const auth = require('./auth');
const trains = require('./trains');
const bookings = require('./bookings');
const admin = require('./admin');

router.use('/auth', auth);
router.use('/trains', trains);
router.use('/bookings', bookings);
router.use('/admin', admin);

module.exports = router;
