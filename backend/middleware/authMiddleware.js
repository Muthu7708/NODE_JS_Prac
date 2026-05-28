const authMiddleware = (req, res, next) => {

    console.log('Checking Authentication');

    next();
};

module.exports = authMiddleware;