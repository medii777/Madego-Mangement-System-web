import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/marefiya';

async function check() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    const count = await mongoose.connection.db.collection('adoptiveparents').countDocuments();
    console.log(`Count in adoptiveparents: ${count}`);
    if (count > 0) {
      const docs = await mongoose.connection.db.collection('adoptiveparents').find({}).limit(2).toArray();
      console.log('Sample adoptiveparents:', JSON.stringify(docs, null, 2));
    }

  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}
check();
