import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    rollNumber: {
      type: Number,
      required: true,
      unique: true
    },
    class: {
      type: String,
      required: true
    },
    section: {
      type: String,
      required: true,
      uppercase: true
    },
    marks: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
