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

export const changePassword = async (req, res) => {
  try {
    console.log("CHANGE PASSWORD BODY:", req.body);
    const { staffId, currentPassword, newPassword } = req.body;

    if (!staffId || !currentPassword || !newPassword) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required"
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        status: "error",
        message: "New password must be at least 6 characters long"
      });
    }

    // Find staff by staffId with password fields
    const user = await staff.findOne({ staffId })
      .select('+adminPassword +workerPassword +managerPassword +password');
    console.log("USER FOUND FOR PASSWORD CHANGE:", user);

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

    // Verify current password
    const isCurrentPasswordMatch = await bcrypt.compare(currentPassword, storedPassword);
    console.log("CURRENT PASSWORD MATCH:", isCurrentPasswordMatch);

    if (!isCurrentPasswordMatch) {
      return res.status(401).json({
        status: "error",
        message: "Current password is incorrect"
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedNewPassword = await bcrypt.hash(newPassword, salt);

    // Update the appropriate password field based on role
    let updateField = {};
    if (user.role === 'System Administrator') {
      updateField = { adminPassword: hashedNewPassword };
    } else if (user.role === 'Social Worker') {
      updateField = { workerPassword: hashedNewPassword };
    } else if (user.role === 'Orphanage Manager/Director') {
      updateField = { managerPassword: hashedNewPassword };
    }

    // Update password in database
    await staff.updateOne({ staffId }, updateField);
    console.log("PASSWORD UPDATED SUCCESSFULLY");

    res.status(200).json({
      status: "success",
      message: "Password changed successfully"
    });

  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      status: "error",
      message: "An error occurred while changing password",
      error: error.message
    });
  }
};
