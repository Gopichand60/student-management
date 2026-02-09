import Student from "../models/Student.js";

/* Add New Student */
export const addStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
};

/* Get All Students */
export const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    next(error);
  }
};

/* Get Student by Roll Number */
export const getStudentByRoll = async (req, res, next) => {
  try {
    const student = await Student.findOne({
      rollNumber: req.params.rollNumber
    });

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.json(student);
  } catch (error) {
    next(error);
  }
};

/* Update Student */
export const updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findOneAndUpdate(
      { rollNumber: req.params.rollNumber },
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.json(student);
  } catch (error) {
    next(error);
  }
};

/* Delete Student */
export const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findOneAndDelete({
      rollNumber: req.params.rollNumber
    });

    if (!student) {
      res.status(404);
      throw new Error("Student not found");
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
};
