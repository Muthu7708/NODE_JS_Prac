const express = require('express');
const router = express.Router();
const path = require('path');
const { authMiddleware, AdminMiddleWare, UserMiddleWare}  = require('../middleware/authMiddleware');

const {Usercontroller } = require('../controllers/authController');
const UserController    = new Usercontroller
router.post('/login', UserController.login);
router.post('/register', UserController.register);
router.post('/logout', UserController.Logout)
// SHOW REGISTER PAGE
router.get('/register', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../../frontend/register.html')
    );
});
router.get('/admin/dashboard', authMiddleware, AdminMiddleWare, (req,res)=>{
    res.sendFile(
        path.join(__dirname, '../../frontend/admin/dashboard.html')
    )
})
router.get('/dashboard',authMiddleware, UserMiddleWare,(req,res)=>{
    
    res.sendFile(
        path.join(__dirname, '../../frontend/users/dashboard.html')
    )
})
router.post('/logout', authMiddleware, (req,res)=>{
    
})
router.get('/check-session', (req, res) => {
    // console.log(req.session);
    res.json(req.session);
});
module.exports = router;