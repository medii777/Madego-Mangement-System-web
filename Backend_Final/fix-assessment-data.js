import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function fixAssessmentData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const assessmentCollection = mongoose.connection.db.collection('assessments');
    
    // Find the assessment
    const assessment = await assessmentCollection.findOne({ 
      staffId: "SW1275",
      adoptiveParentId: "AP8005"
    });
    
    if (!assessment) {
      console.log('Assessment not found!');
      return;
    }
    
    console.log('Found assessment:', assessment._id);
    console.log('Has assessmentData:', !!assessment.assessmentData);
    console.log('AssessmentData keys:', Object.keys(assessment.assessmentData || {}));
    
    // Add sample assessment data if missing
    if (!assessment.assessmentData || Object.keys(assessment.assessmentData).length === 0) {
      console.log('Adding sample assessment data...');
      
      const sampleData = {
        "Mental Health Information": {
          selectedOptions: {
            "yes-1": true,
            "no-2": false,
            "yes-3": true
          },
          details: {
            "1": "Feeling good overall",
            "3": "Some stress but manageable"
          },
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Psychological wellbeing": {
          selectedOptions: {
            "yes-7": true,
            "no-8": false
          },
          details: {
            "7": "Good sleep patterns"
          },
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Family Related Information": {
          selectedOptions: {
            "yes-13": true,
            "yes-14": true
          },
          details: {
            "13": "Strong family bonds"
          },
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Employment Status": {
          selectedOptions: {
            "yes-19": true
          },
          details: {
            "19": "Stable employment"
          },
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Financial Information": {
          selectedOptions: {
            "yes-25": true,
            "no-26": false
          },
          details: {},
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Legal Information": {
          selectedOptions: {
            "no-31": false,
            "no-32": false
          },
          details: {},
          completed: true,
          updatedAt: new Date().toISOString()
        },
        "Medical Issues": {
          selectedOptions: {
            "no-37": false,
            "yes-38": true
          },
          details: {
            "38": "Regular checkups"
          },
          completed: true,
          updatedAt: new Date().toISOString()
        }
      };
      
      const result = await assessmentCollection.updateOne(
        { _id: assessment._id },
        { 
          $set: { 
            assessmentData: sampleData,
            updatedAt: new Date()
          }
        }
      );
      
      console.log('Assessment updated:', result.modifiedCount);
      
      // Verify the update
      const updatedAssessment = await assessmentCollection.findOne({ _id: assessment._id });
      console.log('Updated assessmentData keys:', Object.keys(updatedAssessment.assessmentData || {}));
      
    } else {
      console.log('Assessment already has data');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixAssessmentData();
