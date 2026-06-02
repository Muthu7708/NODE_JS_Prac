const db = require('../config/db.js')
const { Usermodel } = require('../models/Usermodel.js')
class AdminService {
    constructor() {
        this.Usermodel = new Usermodel();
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
}
module.exports = { AdminService }