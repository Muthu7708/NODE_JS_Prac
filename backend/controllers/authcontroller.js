const {
    loginService,
    registerService
} = require('../services/authService');

const login = async (req, res) => {

    const result = await loginService(req.body);

    res.json(result);
};

const register = async (req, res) => {

    const result = await registerService(req.body);

    res.json(result);
};

module.exports = {
    login,
    register
};