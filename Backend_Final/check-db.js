import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function checkAndFixDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    // Get all staff members
    const staffCollection = mongoose.connection.db.collection('staffs');
    const allStaff = await staffCollection.find({}).toArray();
    
    console.log(`Found ${allStaff.length} staff members:`);
    
    for (const staff of allStaff) {
      console.log('\n=== STAFF MEMBER ===');
      console.log('Email:', staff.email);
      console.log('Role:', staff.role);
      console.log('Staff ID:', staff.staffId);
      console.log('Has password field:', !!staff.password);
      console.log('Has adminPassword:', !!staff.adminPassword);
      console.log('Has workerPassword:', !!staff.workerPassword);
      console.log('Has managerPassword:', !!staff.managerPassword);
      
      // Check if passwords are hashed
      if (staff.password) {
        console.log('Password is hashed:', staff.password.startsWith('$2b$'));
      }
      if (staff.adminPassword) {
        console.log('AdminPassword is hashed:', staff.adminPassword.startsWith('$2b$'));
      }
      if (staff.workerPassword) {
        console.log('WorkerPassword is hashed:', staff.workerPassword.startsWith('$2b$'));
      }
      if (staff.managerPassword) {
        console.log('ManagerPassword is hashed:', staff.managerPassword.startsWith('$2b$'));
      }
      
      // Fix password issues
      let updateData = {};
      
      // Determine which password field should be used based on role
      if (staff.role === 'System Administrator') {
        if (!staff.adminPassword && staff.password) {
          // Move password to adminPassword and hash it if needed
          let hashedPassword = staff.password;
          if (!staff.password.startsWith('$2b$')) {
            hashedPassword = await bcrypt.hash(staff.password, 12);
          }
          updateData.adminPassword = hashedPassword;
          updateData.$unset = { password: 1 };
          console.log('Moving password to adminPassword field');
        }
      } else if (staff.role === 'Social Worker') {
        if (!staff.workerPassword && staff.password) {
          // Move password to workerPassword and hash it if needed
          let hashedPassword = staff.password;
          if (!staff.password.startsWith('$2b$')) {
            hashedPassword = await bcrypt.hash(staff.password, 12);
          }
          updateData.workerPassword = hashedPassword;
          updateData.$unset = { password: 1 };
          console.log('Moving password to workerPassword field');
        }
      } else if (staff.role === 'Orphanage Manager/Director') {
        if (!staff.managerPassword && staff.password) {
          // Move password to managerPassword and hash it if needed
          let hashedPassword = staff.password;
          if (!staff.password.startsWith('$2b$')) {
            hashedPassword = await bcrypt.hash(staff.password, 12);
          }
          updateData.managerPassword = hashedPassword;
          updateData.$unset = { password: 1 };
          console.log('Moving password to managerPassword field');
        }
      }
      
      // Apply updates if needed
      if (Object.keys(updateData).length > 0) {
        await staffCollection.updateOne(
          { _id: staff._id },
          updateData
        );
        console.log('Updated password fields for', staff.email);
      }
    }
    
    console.log('\n=== DATABASE CHECK COMPLETE ===');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkAndFixDatabase();
