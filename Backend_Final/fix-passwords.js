import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function fixAllPasswordIssues() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Fix 1: Update manager@marefiya.com role and move password
    console.log('\n=== Fixing manager@marefiya.com ===');
    const manager = await staffCollection.findOne({ email: 'manager@marefiya.com' });
    if (manager) {
      // Hash the password if not already hashed
      let hashedPassword = manager.password;
      if (!manager.password.startsWith('$2b$')) {
        hashedPassword = await bcrypt.hash(manager.password, 12);
        console.log('Hashed manager password');
      }
      
      await staffCollection.updateOne(
        { _id: manager._id },
        { 
          $set: { 
            role: 'Orphanage Manager/Director',
            managerPassword: hashedPassword,
            staffId: 'OM' + Math.floor(1000 + Math.random() * 9000)
          },
          $unset: { password: 1 }
        }
      );
      console.log('Fixed manager account');
    }
    
    // Fix 2: Hash all unhashed admin passwords
    console.log('\n=== Fixing unhashed admin passwords ===');
    const admins = await staffCollection.find({ 
      role: 'System Administrator',
      adminPassword: { $exists: true }
    }).toArray();
    
    for (const admin of admins) {
      if (!admin.adminPassword.startsWith('$2b$')) {
        const hashedPassword = await bcrypt.hash(admin.adminPassword, 12);
        await staffCollection.updateOne(
          { _id: admin._id },
          { $set: { adminPassword: hashedPassword } }
        );
        console.log(`Hashed password for ${admin.email}`);
      }
    }
    
    // Fix 3: Hash manager password
    console.log('\n=== Fixing manager password ===');
    const orphanageManager = await staffCollection.findOne({ 
      email: 'orphanage.manager@marefiya.com' 
    });
    if (orphanageManager && !orphanageManager.managerPassword.startsWith('$2b$')) {
      const hashedPassword = await bcrypt.hash(orphanageManager.managerPassword, 12);
      await staffCollection.updateOne(
        { _id: orphanageManager._id },
        { $set: { managerPassword: hashedPassword } }
      );
      console.log('Hashed orphanage manager password');
    }
    
    // Fix 4: Set password for social worker without password
    console.log('\n=== Setting password for social worker ===');
    const socialWorker = await staffCollection.findOne({ 
      email: 'getanehmedhanit@gmail.com' 
    });
    if (socialWorker && !socialWorker.workerPassword) {
      const defaultPassword = 'Worker@1234';
      const hashedPassword = await bcrypt.hash(defaultPassword, 12);
      await staffCollection.updateOne(
        { _id: socialWorker._id },
        { $set: { workerPassword: hashedPassword } }
      );
      console.log(`Set password for ${socialWorker.email}: ${defaultPassword}`);
    }
    
    // Fix 5: Remove duplicate password field from betolot29@gmail.com
    console.log('\n=== Cleaning up duplicate password field ===');
    const betolot = await staffCollection.findOne({ 
      email: 'betolot29@gmail.com' 
    });
    if (betolot && betolot.password) {
      await staffCollection.updateOne(
        { _id: betolot._id },
        { $unset: { password: 1 } }
      );
      console.log('Removed duplicate password field from betolot29@gmail.com');
    }
    
    console.log('\n=== ALL FIXES COMPLETE ===');
    
    // Show final state
    console.log('\n=== FINAL DATABASE STATE ===');
    const allStaff = await staffCollection.find({}).toArray();
    
    for (const staff of allStaff) {
      console.log(`\n${staff.email} (${staff.role})`);
      console.log(`  Staff ID: ${staff.staffId}`);
      console.log(`  Has correct password field: ${
        staff.role === 'System Administrator' ? !!staff.adminPassword :
        staff.role === 'Social Worker' ? !!staff.workerPassword :
        staff.role === 'Orphanage Manager/Director' ? !!staff.managerPassword : 'No role'
      }`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixAllPasswordIssues();
