
import asyncHandler from 'express-async-handler';
import staff from '../../models/staffModel.js';
import token from 'jsonwebtoken';
import bcrypt from 'bcrypt';


export const createStaff = asyncHandler(async (req, res) => {
  try {
    console.log('Creating new staff with data:', JSON.stringify(req.body, null, 2));
    
    // Prepare staff data
    const { password, role, ...rest } = req.body;
    const staffData = {
      ...rest,
      role: role || 'Staff',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Hash password and store in the correct field based on role
    if (password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      // Store password in the appropriate field based on role
      if (role === 'System Administrator') {
        staffData.adminPassword = hashedPassword;
      } else if (role === 'Social Worker') {
        staffData.workerPassword = hashedPassword;
      } else if (role === 'Orphanage Manager/Director') {
        staffData.managerPassword = hashedPassword;
      } else {
        // Default password field if role doesn't match
        staffData.password = hashedPassword;
      }
    }

    const newStaff = await staff.create(staffData);
    
    console.log('Staff created successfully:', JSON.stringify(newStaff, null, 2));
    
    res.status(201).json({
      status: 'success',
      message: 'Staff Created Successfully',
      data: {
        staff: newStaff,
      },
    });
    
  } catch (error) {
    console.error('Error creating staff:', error);
    
    // Handle specific error cases
    if (error.message === 'Email already exists') {
      return res.status(400).json({
        status: 'error',
        message: 'Email already exists. Please use a different email address.',
        error: error.message
      });
    }
    
    res.status(500).json({
      status: 'error',
      message: 'Failed to create Staff.',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

export const getSingleStaff = asyncHandler(async (req, res) => {
  const { staffId } = req.params;

  const staffData = await staff.findById(staffId);

  if (!staffData) {
    return res.status(404).json({
      status: 'error',
      message: 'Staff not found',
    });
  }

  res.status(200).json({
    status: 'success',
    data: {
      staff: staffData,
    },
  });
});

export const getStaff = asyncHandler(async (req, res) => {
  try {
    const staffs = await staff.find().select('staffId firstName middleName lastName email gender role phoneNumber');


    const staffsWithFullName = staffs.map((staff) => ({
      staffId: staff.staffId,
      fullName: `${staff.firstName ? staff.firstName : ''} ${staff.middleName ? staff.middleName : ''} ${staff.lastName ? staff.lastName : ''}`.trim(),
      // firstName: staff.firstName,
      // middleName: staff.middleName,
      // lastName: staff.lastName,
      email: staff.email,
      gender: staff.gender,
      role: staff.role,
      phoneNumber: staff.phoneNumber,
      
    }));

    res.status(200).json({
      status: 'success',
      message: 'Staff fetched Successfully',
      data: {
        staff: staffsWithFullName,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to Staffs.',
      error: error.message,
    });
  }
});

export const getSocialWorker = asyncHandler(async (req, res) => {
  try {
    const staffs = await staff.find({ role: 'Social Worker' }).select('staffId firstName middleName lastName email gender role phoneNumber');


    const staffsWithFullName = staffs.map((staff) => ({
      staffId: staff.staffId,
      socialWokrerFullName: `${staff.firstName ? staff.firstName : ''} ${staff.middleName ? staff.middleName : ''} ${staff.lastName ? staff.lastName : ''}`.trim(),
      email: staff.email,
      gender: staff.gender,
      phoneNumber: staff.phoneNumber,
      
    }));

    res.status(200).json({
      status: 'success',
      message: 'Social Worker fetched Successfully',
      data: {
        staff: staffsWithFullName,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to Fetch social worker.',
      error: error.message,
    });
  }
});

export const getSocialWorkerId = asyncHandler(async (req, res) => {
  try {
    const staffs = await staff.find({ role: 'Social Worker' }).select('staffId');


    const staffsWithFullName = staffs.map((staff) => ({
      staffId: staff.staffId,
      
    }));

    res.status(200).json({
      status: 'success',
      message: 'Social Worker fetched Successfully',
      data: {
        staff: staffsWithFullName,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to Fetch social worker.',
      error: error.message,
    });
  }
});

export const updateStaff = asyncHandler(async (req, res) => {
  try {
    const { id } = req.params;
    
    // Find the staff member first
    const staffMember = await staff.findById(id);
    
    if (!staffMember) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not found',
      });
    }
    
    // Update the staff member's fields
    Object.keys(req.body).forEach(key => {
      staffMember[key] = req.body[key];
    });
    
    // Save the staff member, which will trigger the pre-save hook
    const updatedStaff = await staffMember.save();
    
    res.status(200).json({
      status: 'success',
      message: 'Staff Updated Successfully',
      data: {
        staff: updatedStaff,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update Staff.',
      error: error.message,
    });
  }
});

export const login = asyncHandler(async (req, res) => {
  console.log('=== LOGIN ATTEMPT ===');
  console.log('Request body:', JSON.stringify(req.body, null, 2));
  const { email, password } = req.body;
 
  try {
    console.log('Looking for user with email:', email);
    const user = await staff.findOne({ email });
    console.log('User found in database:', user ? 'Yes' : 'No');
    
    if (!user) {
      console.log('❌ No user found with email:', email);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    console.log('User details:', {
      id: user._id,
      role: user.role,
      hasAdminPassword: !!user.adminPassword,
      hasWorkerPassword: !!user.workerPassword,
      hasManagerPassword: !!user.managerPassword,
      passwordFields: Object.keys(user.toObject()).filter(k => k.endsWith('Password'))
    });

    console.log('Password field being checked:', 
      user.role === 'System Administrator' ? 'adminPassword' : 
      user.role === 'Social Worker' ? 'workerPassword' : 'managerPassword');

    console.log('Calling comparePasswordInDb...');
    const isPasswordValid = await user.comparePasswordInDb(password);
    console.log('comparePasswordInDb result:', isPasswordValid);
    
    if (!isPasswordValid) {
      console.log('❌ Password validation failed for user:', email);
      console.log('Provided password:', password);
      console.log('Stored password (hashed):', user.adminPassword || user.workerPassword || user.managerPassword);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // // Generate a JWT token (you'll need to implement this part)
    // const token = generateJWTToken(user);

    // Retrieve the user's data from the database
    const userData = await staff.findOne({ email }, { password: 0, __v: 0 });
    const { staffId, firstName,lastName, role, phoneNumber} = userData;

    res.status(200).json({ user: { staffId, role, firstName, lastName, phoneNumber, email} });
  } catch (err) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// function generateJWTToken(user) {
//   // Implement your JWT token generation logic here
//   // This is an example using the jsonwebtoken package
//   const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
//   return token;
// }

export const getStaffId = async (email, password) => {
  try {
    // Call the login function
    const { user, error } = await login({ body: { email, password } });

    if (user) {
      // Extract the staffId from the user object
      return { staffId: user.staffId };
    } else {
      // Return the error message
      return { error: error || 'Login failed' };
    }
  } catch (err) {
    console.error('Error getting staff ID:', err);
    // Return a generic error message
    return { error: 'An error occurred while getting the staff ID.' };
  }
};

export const updateStaffByStaffId = asyncHandler(async (req, res) => {
  try {
    const { staffId } = req.params;
    const updateData = req.body;

    // Find the staff by staffId and update
    const updatedStaff = await staff.findOneAndUpdate(
      { staffId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedStaff) {
      return res.status(404).json({
        status: 'error',
        message: 'No staff found with that staffId',
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        staff: updatedStaff,
      },
    });
  } catch (error) {
    console.error('Error updating staff by staffId:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error updating staff by staffId',
      error: error.message,
    });
  }
});

export const getStaffCount = asyncHandler(async (req, res) => {
  try {
    // Get the total count of staff
    const staffCount = await staff.countDocuments();

    res.status(200).json({
      status: 'success',
      message: 'Staff count fetched successfully',
      data: {
        staffCount,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch staff count.',
      error: error.message,
    });
  }
});


