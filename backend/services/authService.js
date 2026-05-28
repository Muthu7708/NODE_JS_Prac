const loginService = async (data) => {

    const { username, userPassword } = data;

    if (username === 'admin' && userPassword === '1234') {

        return {
            success: true,
            message: 'Login Successful'
        };
    }

    return {
        success: false,
        message: 'Invalid Credentials'
    };
};

const registerService = async (data) => {

    return {
        success: true,
        message: 'Registration Successful',
        data
    };
};

module.exports = {
    loginService,
    registerService
};