import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function testManagerLogin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Find the manager user
    const manager = await staffCollection.findOne({ email: 'orphanage.manager@marefiya.com' });
    
    if (!manager) {
      console.log('Manager user not found!');
      console.log('Searching for any manager accounts...');
      
      // Find all manager accounts
      const allManagers = await staffCollection.find({ 
        role: { $regex: /manager/i, $options: 'i' }
      }).toArray();
      
      console.log('Found manager accounts:', allManagers.length);
      allManagers.forEach(m => {
        console.log(`- Email: ${m.email}, Role: ${m.role}, Staff ID: ${m.staffId}`);
      });
      
      return;
    }
    
    console.log('Found manager user:');
    console.log('Email:', manager.email);
    console.log('Role:', manager.role);
    console.log('Staff ID:', manager.staffId);
    console.log('Has managerPassword:', !!manager.managerPassword);
    console.log('Password starts with $2b$:', manager.managerPassword ? manager.managerPassword.startsWith('$2b$') : 'N/A');
    
    // Test password comparison
    const testPassword = 'Orphanage@123';
    console.log('\nTesting password:', testPassword);
    
    if (manager.managerPassword) {
      const isMatch = await bcrypt.compare(testPassword, manager.managerPassword);
      console.log('Password match result:', isMatch);
      
      // Test the auth controller logic
      let storedPassword = '';
      if (manager.role === 'Orphanage Manager/Director') {
        storedPassword = manager.managerPassword;
      }
      
      console.log('Stored password field used:', storedPassword ? 'managerPassword' : 'none');
      console.log('Role check:', manager.role === 'Orphanage Manager/Director');
      
      const finalMatch = await bcrypt.compare(testPassword, storedPassword);
      console.log('Final auth controller logic result:', finalMatch);
    } else {
      console.log('No managerPassword field found!');
      console.log('Available password fields:');
      console.log('- adminPassword:', !!manager.adminPassword);
      console.log('- workerPassword:', !!manager.workerPassword);
      console.log('- password:', !!manager.password);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testManagerLogin();
