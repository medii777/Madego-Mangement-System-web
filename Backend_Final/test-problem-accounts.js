import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function testSpecificUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Test the problematic accounts
    const problemAccounts = [
      'superadmin@example.com',  // #2
      'admin@marefiya.com',       // #3  
      'admin5845@marefiya.com',   // #4
      'admin585@marefiya.com',    // #5
      'orphanage.manager@marefiya.com', // #7
      'betolot29@gmail.com'       // #9
    ];
    
    console.log('\n=== TESTING PROBLEMATIC ACCOUNTS ===\n');
    
    for (const email of problemAccounts) {
      console.log(`\n🔍 Testing: ${email}`);
      
      const user = await staffCollection.findOne({ email });
      
      if (!user) {
        console.log('❌ User not found in database');
        continue;
      }
      
      console.log(`✅ User found: ${user.role}`);
      console.log(`🆔 Staff ID: ${user.staffId}`);
      
      // Check which password field exists and is hashed
      let passwordField = '';
      let testPassword = '';
      
      if (user.role === 'System Administrator') {
        passwordField = user.adminPassword;
        testPassword = 'Admin@1234';
        console.log(`🔐 Has adminPassword: ${!!user.adminPassword}`);
        if (user.adminPassword) {
          console.log(`🔐 Is hashed: ${user.adminPassword.startsWith('$2b$')}`);
        }
      } else if (user.role === 'Orphanage Manager/Director') {
        passwordField = user.managerPassword;
        testPassword = 'Manager@1234';
        console.log(`🔐 Has managerPassword: ${!!user.managerPassword}`);
        if (user.managerPassword) {
          console.log(`🔐 Is hashed: ${user.managerPassword.startsWith('$2b$')}`);
        }
      } else if (user.role === 'Social Worker') {
        passwordField = user.workerPassword;
        testPassword = 'Worker@1234';
        console.log(`🔐 Has workerPassword: ${!!user.workerPassword}`);
        if (user.workerPassword) {
          console.log(`🔐 Is hashed: ${user.workerPassword.startsWith('$2b$')}`);
        }
      }
      
      // Test the password
      if (passwordField) {
        try {
          const isMatch = await bcrypt.compare(testPassword, passwordField);
          console.log(`🔑 Password match: ${isMatch}`);
          
          if (!isMatch) {
            console.log('⚠️  PASSWORD DOES NOT MATCH - NEEDS FIX');
          }
        } catch (error) {
          console.log('❌ Error comparing password:', error.message);
        }
      } else {
        console.log('❌ No password field found for this role');
      }
      
      console.log('---');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testSpecificUsers();
