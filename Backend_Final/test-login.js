import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function testLoginDirectly() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Find the admin user
    const admin = await staffCollection.findOne({ email: 'admin@example.com' });
    
    if (!admin) {
      console.log('Admin user not found!');
      return;
    }
    
    console.log('Found admin user:');
    console.log('Email:', admin.email);
    console.log('Role:', admin.role);
    console.log('Staff ID:', admin.staffId);
    console.log('Has adminPassword:', !!admin.adminPassword);
    console.log('Password starts with $2b$:', admin.adminPassword.startsWith('$2b$'));
    
    // Test password comparison
    const testPassword = 'Admin@1234';
    console.log('\nTesting password:', testPassword);
    
    const isMatch = await bcrypt.compare(testPassword, admin.adminPassword);
    console.log('Password match result:', isMatch);
    
    // Test the auth controller logic
    let storedPassword = '';
    if (admin.role === 'System Administrator') {
      storedPassword = admin.adminPassword;
    }
    
    console.log('Stored password field used:', storedPassword ? 'adminPassword' : 'none');
    
    const finalMatch = await bcrypt.compare(testPassword, storedPassword);
    console.log('Final auth controller logic result:', finalMatch);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testLoginDirectly();
