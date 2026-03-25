const Student = require('../models/studentModel');

const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            message: "Students fetched successfully",
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching students",
            error: error.message
        });
    }
};

const createStudent = async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        const saved = await newStudent.save();

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: saved
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating student",
            error: error.message
        });
    }
};

module.exports = {
    getStudents,
    createStudent
};