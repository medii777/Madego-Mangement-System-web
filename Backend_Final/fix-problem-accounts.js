import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function fixProblemAccounts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Fix the problematic accounts with correct passwords
    const fixes = [
      { email: 'superadmin@example.com', password: 'Admin@1234', role: 'System Administrator' },
      { email: 'admin@marefiya.com', password: 'Admin@1234', role: 'System Administrator' },
      { email: 'admin5845@marefiya.com', password: 'Admin@1234', role: 'System Administrator' },
      { email: 'admin585@marefiya.com', password: 'Admin@1234', role: 'System Administrator' },
      { email: 'orphanage.manager@marefiya.com', password: 'Manager@1234', role: 'Orphanage Manager/Director' },
      { email: 'betolot29@gmail.com', password: 'Worker@1234', role: 'Social Worker' }
    ];
    
    console.log('\n=== FIXING PROBLEMATIC ACCOUNTS ===\n');
    
    for (const fix of fixes) {
      console.log(`🔧 Fixing: ${fix.email}`);
      
      // Hash the new password
      const hashedPassword = await bcrypt.hash(fix.password, 12);
      
      // Determine which field to update based on role
      let updateField = {};
      if (fix.role === 'System Administrator') {
        updateField = { adminPassword: hashedPassword };
      } else if (fix.role === 'Orphanage Manager/Director') {
        updateField = { managerPassword: hashedPassword };
      } else if (fix.role === 'Social Worker') {
        updateField = { workerPassword: hashedPassword };
      }
      
      // Update the user
      await staffCollection.updateOne(
        { email: fix.email },
        { $set: updateField }
      );
      
      console.log(`✅ Fixed ${fix.email} with password: ${fix.password}`);
      console.log('---');
    }
    
    console.log('\n🎯 ALL PROBLEMATIC ACCOUNTS FIXED!');
    
    // Test one account to verify
    const testUser = await staffCollection.findOne({ email: 'superadmin@example.com' });
    const testMatch = await bcrypt.compare('Admin@1234', testUser.adminPassword);
    console.log(`\n✅ Verification test for superadmin@example.com: ${testMatch ? 'SUCCESS' : 'FAILED'}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixProblemAccounts();
