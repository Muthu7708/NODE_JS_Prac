const db = require('../config/db.js')
const { Usermodel } = require('../models/Usermodel.js')
const { Employeemodel } = require('../models/Employeemodel.js')
class AdminService {
    constructor() {
        this.Usermodel = new Usermodel();
        this.Employeemodel = new Employeemodel();
    }

    getDashboardData = async () => {
        // Implementation for fetching dashboard data
        try {
            const users = await this.Usermodel.getAllUsers();
            return {
                users
            }
        } catch (error) {
            throw new Error('Failed to fetch dashboard data');
        }
    }
    createEmployee = async (empName, empEmail, empPassword, empDepartment, empPosition) => {
        try {
            const newEmployee = await this.Employeemodel.createEmployee(empName, empEmail, empPassword, empDepartment, empPosition);
            return newEmployee;
        } catch (error) {
            throw new Error('Failed to create employee');
        }
    }
}
module.exports = { AdminService }