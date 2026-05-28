const successResponse = (res, data) => {

    res.json({
        success: true,
        data
    });
};

const errorResponse = (res, message) => {

    res.status(400).json({
        success: false,
        message
    });
};

module.exports = {
    successResponse,
    errorResponse
};