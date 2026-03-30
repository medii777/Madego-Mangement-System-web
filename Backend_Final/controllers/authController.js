import bcrypt from "bcrypt";
import staff from "../models/staffModel.js";

export const login = async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);
    const { email, password } = req.body;

    // Find staff by email with password fields
    const user = await staff.findOne({ email })
      .select('+adminPassword +workerPassword +managerPassword +password');
    console.log("USER FOUND:", user);

    if (!user) {
      return res.status(404).json({ 
        status: "error",
        message: "Staff not found" 
      });
    }

    // Determine which password field to check based on role
    let storedPassword = '';
    if (user.role === 'System Administrator') {
      storedPassword = user.adminPassword;
    } else if (user.role === 'Social Worker') {
      storedPassword = user.workerPassword;
    } else if (user.role === 'Orphanage Manager/Director') {
      storedPassword = user.managerPassword;
    }

    if (!storedPassword) {
      return res.status(401).json({ 
        status: "error",
        message: "Invalid credentials" 
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, storedPassword);
    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ 
        status: "error",
        message: "Invalid credentials" 
      });
    }

    // Return user data without sensitive information
    const userData = {
      staffId: user.staffId,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
      phoneNumber: user.phoneNumber,
      email: user.email
    };

    res.status(200).json({
      status: "success",
      user: userData
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      status: "error",
      message: "An error occurred during login",
      error: error.message
    });
  }
};
