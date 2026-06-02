// const express = require('express');
// const router = express.Router();

// const {
//     getEmployees,
//     addEmployee
// } = require('../controllers/employeeController');

// const authMiddleware = require('../middleware/authMiddleware');
// const roleMiddleware = require('../middleware/roleMiddleware');

// router.get('/', authMiddleware, getEmployees);

// router.post(
//     '/add',
//     authMiddleware,
//     roleMiddleware('admin'),
//     addEmployee
// );

// module.exports = router;