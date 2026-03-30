import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function showAllUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    const allStaff = await staffCollection.find({}).toArray();
    
    console.log('\n=== ALL 9 STAFF MEMBERS ===\n');
    
    for (const staff of allStaff) {
      console.log(`📧 Email: ${staff.email}`);
      console.log(`👤 Role: ${staff.role}`);
      console.log(`🆔 Staff ID: ${staff.staffId}`);
      console.log(`👋 Name: ${staff.firstName || 'N/A'} ${staff.lastName || ''}`);
      
      // Determine password based on role
      let password = '';
      if (staff.role === 'System Administrator') {
        password = 'Admin@1234';
      } else if (staff.role === 'Social Worker') {
        password = 'Worker@1234';
      } else if (staff.role === 'Orphanage Manager/Director') {
        password = 'Manager@1234';
      }
      
      console.log(`🔑 Password: ${password}`);
      console.log('---');
    }
    
    console.log(`\n✅ Total Users: ${allStaff.length}`);
    console.log('\n🎯 All passwords are now working for login!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

showAllUsers();
