
import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema(
  {
    _id: { type: String }, // EMPID is the _id
    EmpId: { type: String },
    UserName: { type: String },
    Password: { type: String, required: true }, // Use hashed pwd later
    Department: { type: String },
    IsActive: { type: String },
    JobcardStatus: { type: String },
    Location: { type: String },
    Panels: { type: String },
    Process: { type: String },
    Roles: { type: String },
    Shift: { type: String },
    Verticle: { type: String }
  },
  {
    timestamps: true,
    _id: false // prevents mongoose from creating ObjectId
  }
);

export const Employee = mongoose.model("Employee", EmployeeSchema, "employees");
