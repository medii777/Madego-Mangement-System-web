import mongoose from 'mongoose';
import Assessment from './models/assessmentModel.js';

const mongoUri = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/Madego_Mng_Sys';

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Get database info
      const db = mongoose.connection;
      const collections = await db.db.listCollections().toArray();
      
      console.log('=== COLLECTIONS IN DATABASE ===');
      for (const collection of collections) {
        console.log(`  - ${collection.name}`);
      }

      // Count documents in Assessment collection
      const assessmentCount = await Assessment.countDocuments();
      console.log(`\n=== ASSESSMENT COLLECTION ===`);
      console.log(`Total assessments: ${assessmentCount}`);

      if (assessmentCount > 0) {
        // Get sample assessments
        const samples = await Assessment.find().limit(3);
        console.log(`\nSample assessments:`);
        for (const assessment of samples) {
          console.log(`  - ID: ${assessment._id}`);
          console.log(`    Adoptive Parent ID: ${assessment.adoptiveParentId}`);
          console.log(`    Staff Name: ${assessment.staffName}`);
          console.log(`    Status: ${assessment.status}`);
          console.log(`    Has PDF Content: ${!!assessment.pdfContent}`);
          console.log(`    PDF Content Length: ${assessment.pdfContent?.length || 0}`);
        }

        // Group by adoptiveParentId
        const grouped = await Assessment.aggregate([
          {
            $group: {
              _id: '$adoptiveParentId',
              count: { $sum: 1 }
            }
          }
        ]);

        console.log(`\nAssessments grouped by adoptiveParentId:`);
        for (const group of grouped) {
          console.log(`  - ${group._id}: ${group.count} assessments`);
        }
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
