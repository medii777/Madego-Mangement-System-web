import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/marefiya';

async function check() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    // Check some possible names for parent to be
    const namesToCheck = ['parentToBe', 'parenttobes', 'parent-to-be', 'parentstobe', 'parent-to-bes'];
    for (const name of namesToCheck) {
      const count = await mongoose.connection.db.collection(name).countDocuments();
      console.log(`Count in ${name}: ${count}`);
    }
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}
check();
