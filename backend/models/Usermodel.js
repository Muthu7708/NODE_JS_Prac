const db = require('../config/db.js')

class Usermodel{
    async findUser(MobNO){
        const MobileNo = MobNO;
        const sql = `SELECT * FROM users where 'UserMobNo' = ${MobileNo} `
        console.log(sql)
        // process.exit();
        return new Promise((resolve, reject) => {
            db.query(
                sql,
                [MobileNo],
                (err, result)=>{
                    if(err){console.log('err here')
                        reject(err)
                    }else{
                        resolve(result[0])
                    }
                }
            )
        })
    }
    async createUser(UserData){

        const { UserMobNo,userPassword,username, userFullName } = UserData;

        const sql = `INSERT INTO users
                (UserMobNo, userPassword, username, userFullName)
                VALUES(?,?,?,?)`;
        return new Promise((resolve, reject) => {
        db.query(
            sql,
            [UserMobNo,userPassword,username, userFullName],
            (error,result)=>{
                if(error){console.log('here')
                   reject(error)
                }else{
                    resolve(result)
                }
            })
        })
    }
}
module.exports = { Usermodel }