const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Muthu@123',
    database: 'employee_management'
});

connection.connect((err) => {

    if (err) {
        console.log('Database connection failed');
        return;
    }

    console.log('Database Connected');
});

module.exports = connection;