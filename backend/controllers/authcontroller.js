
const db = require('../config/db.js')

const { authService } = require('../services/authService');

class Usercontroller{
    constructor (){
        this.authService = new authService();
    }
    login = async (req, res) => {
        
        const result = await this.authService.loginService(req.body);
        // console.log(result)
        if(result.success){
            req.session.user ={
                username: result.username,
                UserRole: result.role
            } 
            // console.log(req.session)
            
        }
        res.json(result);
    };

    register = async (req, res) => {    
        // console.log(req.body)
        try{
            const result = await this.authService.registerUser(req.body)
            res.json(result)
        }catch(error){
            res.status(500).json({
                message: error.message
            })
        }
    };
    Logout =  (req,res) =>{
        req.session.destroy((err)=>{console.log(4)
            if(err){
                return 
                    res.status(402).json({
                    message: 'logout failed',
                    success: false
                })
            }
            res.clearCookie('connect.sid');
            res.status(200).json({
                success: true,
                message:'Log out successfull'
            })
        })
    }
}
module.exports = {
    Usercontroller
};