const mongoose = require('mongoose');
require('dotenv').config();

async function updatePassword() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('Connected to MongoDB');
    const email = 'betolot29@gmail.com';
    const hashedPassword = '.TRB8uf/qfRb1LFauKAOvjPoxxlUIq6O';
    
    console.log('Updating password...');
    const result = await mongoose.connection.db.collection('staffs').updateOne(
      { email: email },
      {
        $set: {
          adminPassword: hashedPassword,
          updatedAt: new Date()
        }
      }
    );
    
    console.log('Update result:', result);
    console.log('Password updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  } finally {
    if (mongoose.connection) {
      await mongoose.connection.close();
    }
  }
}

updatePassword();
