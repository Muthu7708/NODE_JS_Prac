const employeeModel = require('../models/employeeModel');

const getEmployees = async (req, res) => {

    const employees = await employeeModel.getAllEmployees();

    res.json(employees);
};

const addEmployee = async (req, res) => {

    const employee = req.body;

    const result = await employeeModel.addEmployee(employee);

    res.json(result);
};

module.exports = {
    getEmployees,
    addEmployee
};