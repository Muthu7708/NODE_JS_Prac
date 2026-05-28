const express = require('express');
const router = express.Router();

const {
    markAttendance,
    getAttendance
} = require('../controllers/attendanceController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/mark', authMiddleware, markAttendance);

router.get('/list', authMiddleware, getAttendance);

module.exports = router;