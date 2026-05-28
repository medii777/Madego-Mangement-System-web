import mongoose from 'mongoose';
import AdoptiveParent from './models/adoptiveParentModel.js';

const mongoUri = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/Madego_Mng_Sys';

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      const count = await AdoptiveParent.countDocuments();
      console.log(`\nTotal adoptive parents: ${count}`);

      if (count > 0) {
        const parents = await AdoptiveParent.find().limit(5);
        console.log(`\nSample adoptive parents:`);
        for (const parent of parents) {
          console.log(`  - ID: ${parent.adoptiveParentId}`);
          console.log(`    Father: ${parent.f_firstName} ${parent.f_lastName}`);
          console.log(`    Mother: ${parent.m_firstName} ${parent.m_lastName}`);
        }
      } else {
        console.log('\n⚠️ No adoptive parents found in the database!');
      }

    } catch (error) {
      console.error('Error:', error);
    } finally {
      mongoose.connection.close();
      process.exit(0);
    }
  })
  .catch(error => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
