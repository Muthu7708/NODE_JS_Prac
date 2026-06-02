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
}
module.exports = { Admincontroller }