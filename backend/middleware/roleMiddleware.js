const roleMiddleware = (role) => {

    return (req, res, next) => {

        console.log(`Checking Role : ${role}`);

        next();
    };
};

module.exports = roleMiddleware;