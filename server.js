const express = require('express');
const path = require('path');

const app = express();
const PORT = 3002;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static Files
app.use(express.static(path.join(__dirname, 'frontend')));
app.get('/', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'frontend', 'index.html')
    );
});
// Routes
app.use('/auth', require('./backend/routes/authRoute'));
app.use('/employee', require('./backend/routes/employeeRoute'));
app.use('/attendance', require('./backend/routes/attendanceRoute'));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});