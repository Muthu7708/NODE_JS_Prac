const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();
const PORT = 3002;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret: 'my-secret-key',
        resave: false,
        saveUninitialized: false
    })
);

// Static Files
app.use(express.static(path.join(__dirname, 'frontend')));
app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'frontend', 'index.html')
    );
});

// Routes
app.use('/auth', require('./backend/routes/authRoute'));
app.use('/admin',require('./backend/routes/adminRoute'));
app.use('/api',require('./backend/routes/adminRoute'));
app.use('/employees',require('./backend/routes/adminRoute'));
// app.use('/api',require('./backend/routes/adminRoute'));
// app.use('/employee', require('./backend/routes/employeeRoute'));
// app.use('/attendance', require('./backend/routes/attendanceRoute'));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});