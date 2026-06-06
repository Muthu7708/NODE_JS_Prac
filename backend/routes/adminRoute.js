const express = require('express');
const router = express.Router();
const path = require('path');
const { authMiddleware, AdminMiddleWare}  = require('../middleware/authMiddleware');

const { Admincontroller } = require('../controllers/adminController');

const AdminController    = new Admincontroller
router.get('/dashboard', authMiddleware, AdminMiddleWare, AdminController.getDashboard);
// router.get('/admin/dashboard', authMiddleware, AdminMiddleWare, AdminController.getEmployees);
router.get('/create', authMiddleware, AdminMiddleWare, (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/admin/employees.html'));
});
router.post('/create', authMiddleware, AdminMiddleWare, AdminController.createEmployee);

module.exports  = router