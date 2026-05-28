const getAllEmployees = async () => {

    return [
        {
            id: 1,
            name: 'Muthu',
            department: 'IT'
        }
    ];
};

const addEmployee = async (employee) => {

    return {
        success: true,
        employee
    };
};

module.exports = {
    getAllEmployees,
    addEmployee
};