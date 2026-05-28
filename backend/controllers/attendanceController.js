const markAttendance = async (req, res) => {

    res.json({
        success: true,
        message: 'Attendance marked'
    });
};

const getAttendance = async (req, res) => {

    res.json({
        success: true,
        message: 'Attendance list'
    });
};

module.exports = {
    markAttendance,
    getAttendance
};