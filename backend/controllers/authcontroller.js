
const db = require('../config/db.js')

const { authService } = require('../services/authService');

class Usercontroller{
    constructor (){
        this.authService = new authService();
    }
    login = async (req, res) => {
        
        const result = await this.authService.loginService(req.body);
        console.log(result)
        if(result.success){
            req.session.user ={
                username: result.username,
                UserRole: result.role
            } 
            console.log(req.session)
            
        }
        res.json(result);
    };

    register = async (req, res) => {
        console.log(req.body)
        try{
            const result = await this.authService.registerUser(req.body)
            res.json(result)
        }catch(error){
            res.status(500).json({
                message: error.message
            })
        }
    };
}
module.exports = {
    Usercontroller
};