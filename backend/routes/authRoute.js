const express = require('express');
const router = express.Router();
const path = require('path');

const { login, register } = require('../controllers/authController');

router.post('/login', login);
router.post('/register', register);

// SHOW REGISTER PAGE
router.get('/register', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../../frontend/register.html')
    );
});
    
module.exports = router;