import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function checkAndCreateManager() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Find the manager user
    const manager = await staffCollection.findOne({ email: 'orphanage.manager@marefiya.com' });
    
    if (!manager) {
      console.log('Manager user not found! Creating new manager account...');
      
      // Create manager account
      const hashedPassword = await bcrypt.hash('Orphanage@123', 10);
      
      const newManager = {
        staffId: 'OM9192',
        firstName: 'Manager',
        lastName: 'User',
        email: 'orphanage.manager@marefiya.com',
        phoneNumber: '1234567890',
        role: 'Orphanage Manager/Director',
        managerPassword: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      const result = await staffCollection.insertOne(newManager);
      console.log('Manager account created successfully:', result.insertedId);
      
      // Test the new account
      const testManager = await staffCollection.findOne({ email: 'orphanage.manager@marefiya.com' });
      const isMatch = await bcrypt.compare('Orphanage@123', testManager.managerPassword);
      console.log('Password test result:', isMatch);
      
    } else {
      console.log('Found existing manager:');
      console.log('Email:', manager.email);
      console.log('Role:', manager.role);
      console.log('Staff ID:', manager.staffId);
      
      // Test password
      const testPassword = 'Orphanage@123';
      if (manager.managerPassword) {
        const isMatch = await bcrypt.compare(testPassword, manager.managerPassword);
        console.log('Password match result:', isMatch);
      } else {
        console.log('No managerPassword field! Updating account...');
        
        // Update with correct password
        const hashedPassword = await bcrypt.hash('Orphanage@123', 10);
        await staffCollection.updateOne(
          { email: 'orphanage.manager@marefiya.com' },
          { $set: { managerPassword: hashedPassword, updatedAt: new Date() } }
        );
        
        const updatedManager = await staffCollection.findOne({ email: 'orphanage.manager@marefiya.com' });
        const isMatch = await bcrypt.compare('Orphanage@123', updatedManager.managerPassword);
        console.log('Updated password test result:', isMatch);
      }
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkAndCreateManager();
