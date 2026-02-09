import express from "express";
import {
  addStudent,
  getAllStudents,
  getStudentByRoll,
  updateStudent,
  deleteStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.post("/", addStudent);
router.get("/", getAllStudents);
router.get("/:rollNumber", getStudentByRoll);
router.put("/:rollNumber", updateStudent);
router.delete("/:rollNumber", deleteStudent);

export default router;
