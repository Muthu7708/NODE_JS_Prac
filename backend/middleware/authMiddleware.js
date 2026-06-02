const authMiddleware = (req, res, next) => {
    if (!req.session.user) {
        return res.status(401).json({
            message: 'Please login first'
        });
    }
    next();
};
const UserMiddleWare = (req, res, next) =>{
    if(req.session.user.UserRole !== 'User'){
        return res.status(401).json({
            message: 'Access denied'
        })
    }
    next();
}

const AdminMiddleWare = (req, res, next) => {
    if(req.session.user.UserRole !== 'admin'){
        return res.status(401).json({
            message: 'User Not Allowed Admin'
        });
    }
    next();

}
module.exports = {authMiddleware, UserMiddleWare, AdminMiddleWare};