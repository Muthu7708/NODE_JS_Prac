const db = require('../config/db.js')

class Usermodel{
    async findUser(MobNO){
        const MobileNo = MobNO;
        const sql = `SELECT * FROM users where 'UserMobNo' = ${MobileNo} `
        console.log(sql)
        return new Promise((resolve, reject) => {
            db.query(
                sql,
                [MobileNo],
                (err, result)=>{
                    if(err){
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
    async CheckUser(UserName){
        const ExistUserName = UserName

        const sql = `SELECT UserMobNo  FROM users WHERE UserMobNo = '${ExistUserName}'`;
        console.log(sql)
        // select * from users
        return new Promise ((resolve, reject)=>{
            db.query(
            sql,
            [ExistUserName],
            (err, result)=>{
                if(err){
                    reject(err)
                }else{
                    resolve(result)
                }
            })
        })
        
    }
    // async getAllUsers(){
    //     const sql = `SELECT count(*) as totalemloyees FROM users`
       
    //     const result = await db.query(sql)
        
    //     return result[0].totalemployees;
    //     // res.json({
    //     //     success: true,
    //     //     totalemloyees: result[0].totalemloyees
    //     // })
    // }
    getAllUsers() {
        return new Promise((resolve, reject) => {
            const sql = `SELECT COUNT(*) AS totalemployees FROM users`;

            db.query(sql, (err, result) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(result[0].totalemployees);
                // console.log(result[0].totalemployees)
            });
        });
}
}
module.exports = { Usermodel }