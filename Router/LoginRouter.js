import express from "express"
import { Employee } from "../Model/LogInModel.js";
const Router = express.Router(); 

Router.post("/Login", async(req, res) => {
    try {
        const { EmpId, Password } = req.body;

           // 1. Find user by EmpId
    const user = await Employee.findOne({
  $or: [
    { EmpId: EmpId },
    { _id: EmpId }
  ]
});


    if (!user) {
      return res.status(401).json({ message: "Invalid EmpId or Password" });
    }

    // 2. Compare password
    if (user.Password !== Password) {
      return res.status(401).json({ message: "Invalid EmpId or Password" });
    }

    // 3. Remove password before sending
    const userData = user.toObject();
    delete userData.Password;

    return res.json({
      message: "Login successful",
      user: userData,
    });
    } catch (error) {
        console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
    }
})

export default Router