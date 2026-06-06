const db = require('../config/db.js')

class Employeemodel {
     async createEmployee(empName, empEmail, empPassword, empDepartment, empPosition) {
        const sql = 'INSERT INTO employees (emp_name, email, emp_password, department, position, active) VALUES (?, ?, ?, ?, ?, ?)';
        const values = [empName, empEmail, empPassword, empDepartment, empPosition, 1];
        try {
            return await new Promise((resolve, reject) =>{
                db.query(sql, values, (error, result) => {
                    if (error) {
                        console.error('Database error:', error);
                        reject(error);
                    } else {
                        resolve(result);
                    }
                })
            });
            // const [result] = await db.execute(sql, values);
            // return {
            //     id: result.insertId,
            //     name: empName,
            //     email: empEmail,
            //     department: empDepartment,
            //     position: empPosition,
            //     active: 1
            // };
        } catch (error) {
            console.error('createEmployee error:', error);
            throw new Error('Failed to create employee');
        }
    }
}

module.exports = { Employeemodel }