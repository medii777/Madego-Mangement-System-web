import mongoose from 'mongoose';
import Assessment from './models/assessmentModel.js';

mongoose.connect('mongodb://127.0.0.1:27017/madego_db', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to DB');
    try {
      const newAssessment = new Assessment({
        staffId: 'SW123',
        staffName: 'Test Staff',
        adoptiveParentId: 'AP123',
        assessmentType: 'Comprehensive_Assessment',
        responses: {
          'Mental Health Information': { completed: true }
        },
        assessmentData: {
          'Mental Health Information': { completed: true }
        },
        action: 'approve',
        status: 'approved'
      });
      await newAssessment.save();
      console.log('Saved successfully');
    } catch (error) {
      console.error('Validation Error:', error);
    }
    mongoose.connection.close();
  });
