const db = require('../config/db.js')
const { Usermodel } = require('../models/Usermodel.js')
class authService{
    constructor() {
        this.userModel = new Usermodel();
    }
    async loginService (data)  {
        const { username, userPassword } = data;
        // console.log(username)
        // 
        const ExistuserName  = await this.userModel.CheckUser(data.username)
        console.log(ExistuserName)
        if (ExistuserName.length > 0){
            if (username === 'admin' && userPassword === '1234') {
                return {
                    success: true,
                    message: 'Login Successful',
                    role    : 'admin',
                    username: 'admin'
                };
            }else if(username !== 'admin' && userPassword !== '1234'){
                    
                return{
                    success:true,
                    message: 'login successful',
                    username: username,
                    role    : 'User'
                }
            }else{
                return {
                    success: false,
                    message: 'Invalid Credentials'
                };
            }
    }else{
        return{
            success: false,
            message:'Invalid credential'
        }
    }
        
    };

    async registerUser (data)  {
        const ExistingUser = await this.userModel.findUser(data.UserMobNo);
        if(ExistingUser){
            throw new error ('user is already existing')
        }
        const result = await this.userModel.createUser(data);
        return{
            message: 'user registerd',
            data: result
        }
    };
}
module.exports = {authService};