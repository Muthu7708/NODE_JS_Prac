const db = require('../config/db.js')

const { AdminService } = require('../services/AdminService.js')

class Admincontroller{
    constructor(){
        this.AdminService = new AdminService();
    }
    getDashboard = async (req,res)=>{
        try{
            const result = await this.AdminService.getDashboardData();
            console.log(result)
            res.json({
                result
            })
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }
    createEmployee = async (req,res) => {
        const { empName, empEmail, empPassword, empDepartment, empPosition } = req.body;
        try {
            const result = await this.AdminService.createEmployee(empName, empEmail, empPassword, empDepartment, empPosition);
            res.json({
                success: true,
                message: 'Employee created successfully',
                employee: result
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}
module.exports = { Admincontroller }