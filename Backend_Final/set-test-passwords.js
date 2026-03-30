import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';

dotenv.config();

async function setTestPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const staffCollection = mongoose.connection.db.collection('staffs');
    
    // Set known password for admin@example.com
    const testPassword = 'Admin@1234';
    const hashedPassword = await bcrypt.hash(testPassword, 12);
    
    await staffCollection.updateOne(
      { email: 'admin@example.com' },
      { $set: { adminPassword: hashedPassword } }
    );
    
    console.log(`Set password for admin@example.com: ${testPassword}`);
    
    // Set known password for manager@marefiya.com
    const managerPassword = 'Manager@1234';
    const hashedManagerPassword = await bcrypt.hash(managerPassword, 12);
    
    await staffCollection.updateOne(
      { email: 'manager@marefiya.com' },
      { $set: { managerPassword: hashedManagerPassword } }
    );
    
    console.log(`Set password for manager@marefiya.com: ${managerPassword}`);
    
    // Set known password for getanehmedhanit@gmail.com
    const workerPassword = 'Worker@1234';
    const hashedWorkerPassword = await bcrypt.hash(workerPassword, 12);
    
    await staffCollection.updateOne(
      { email: 'getanehmedhanit@gmail.com' },
      { $set: { workerPassword: hashedWorkerPassword } }
    );
    
    console.log(`Set password for getanehmedhanit@gmail.com: ${workerPassword}`);
    
    console.log('\n=== TEST PASSWORDS SET ===');
    console.log('Admin Login: admin@example.com / Admin@1234');
    console.log('Manager Login: manager@marefiya.com / Manager@1234');
    console.log('Social Worker Login: getanehmedhanit@gmail.com / Worker@1234');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

setTestPassword();
