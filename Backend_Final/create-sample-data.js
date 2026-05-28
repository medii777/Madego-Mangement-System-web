import mongoose from 'mongoose';
import AdoptiveParent from './models/adoptiveParentModel.js';
import Assessment from './models/assessmentModel.js';

const mongoUri = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/Madego_Mng_Sys';

mongoose.connect(mongoUri)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    try {
      // Create sample adoptive parents
      const parents = await AdoptiveParent.insertMany([
        {
          adoptiveParentId: 'AP0001',
          f_firstName: 'John',
          f_lastName: 'Smith',
          f_email: 'john.smith@example.com',
          f_phoneNumber: 1234567890,
          f_occupation: 'Software Engineer',
          m_firstName: 'Jane',
          m_lastName: 'Smith',
          m_email: 'jane.smith@example.com',
          m_phoneNumber: 9876543210,
          m_occupation: 'Doctor',
          address: '123 Main Street, Addis Ababa',
          status: 'Active'
        },
        {
          adoptiveParentId: 'AP0002',
          f_firstName: 'Ahmed',
          f_lastName: 'Hassan',
          f_email: 'ahmed.hassan@example.com',
          f_phoneNumber: 5555555555,
          f_occupation: 'Businessman',
          m_firstName: 'Fatima',
          m_lastName: 'Hassan',
          m_email: 'fatima.hassan@example.com',
          m_phoneNumber: 4444444444,
          m_occupation: 'Teacher',
          address: '456 Nile Avenue, Addis Ababa',
          status: 'Active'
        }
      ]);

      console.log(`✅ Created ${parents.length} adoptive parents`);

      // Create sample assessments with PDF content
      const sampleHtmlContent = (parentId, fatherName, motherName) => `<!DOCTYPE html>
<html>
<head>
    <title>Complete Parent Assessment Report - ${parentId}</title>
    <style>
        body { 
            font-family: Arial, sans-serif; 
            margin: 20px; 
            background-color: #f5f5f5;
        }
        .header { 
            text-align: center; 
            border-bottom: 2px solid #333; 
            padding-bottom: 20px; 
            margin-bottom: 30px;
            background-color: white;
            padding: 20px;
            border-radius: 5px;
        }
        .section { 
            margin-bottom: 25px; 
            padding: 15px; 
            border: 1px solid #ddd;
            background-color: white;
            border-radius: 5px;
        }
        .subsection { margin-bottom: 15px; }
        .question { font-weight: bold; margin-bottom: 5px; color: #333; }
        .answer { 
            margin-left: 20px; 
            margin-bottom: 10px; 
            padding: 5px; 
            background: #f9f9f9;
            border-left: 3px solid #007bff;
        }
        .yes-answer { color: #28a745; font-weight: bold; }
        .no-answer { color: #dc3545; font-weight: bold; }
        .detail-answer { color: #007bff; font-style: italic; }
        .status { 
            padding: 10px; 
            border-radius: 5px; 
            text-align: center; 
            margin: 20px 0;
            font-size: 18px;
            font-weight: bold;
        }
        .pending { background-color: #fff3cd; color: #856404; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Complete Parent Assessment Report</h1>
        <h2>Case ID: ${parentId}</h2>
        <p><strong>Father:</strong> ${fatherName}</p>
        <p><strong>Mother:</strong> ${motherName}</p>
        <p><strong>Assessment Date:</strong> ${new Date().toLocaleDateString()}</p>
    </div>
    
    <div class="status pending">
        <h3>Current Status: PENDING MANAGER REVIEW</h3>
    </div>
    
    <div class="section">
        <h2>Mental Health Information</h2>
        <div class="subsection">
            <div class="question">1. Have you ever been diagnosed with a mental illness?</div>
            <div class="answer"><span class="yes-answer">YES</span></div>
            <div class="detail-answer">Details: Mild anxiety disorder, managed with therapy and exercise</div>
        </div>
        <div class="subsection">
            <div class="question">2. Are you currently in treatment for any mental health issues?</div>
            <div class="answer"><span class="no-answer">NO</span></div>
        </div>
        <div class="subsection">
            <div class="question">3. Do you have a history of depression?</div>
            <div class="answer"><span class="no-answer">NO</span></div>
        </div>
    </div>

    <div class="section">
        <h2>Financial Information</h2>
        <div class="subsection">
            <div class="question">1. How would you describe your financial situation?</div>
            <div class="answer"><span class="yes-answer">STABLE</span></div>
        </div>
        <div class="subsection">
            <div class="question">2. Do you have a stable income?</div>
            <div class="answer"><span class="yes-answer">YES</span></div>
        </div>
        <div class="subsection">
            <div class="question">3. Are you able to save money?</div>
            <div class="answer"><span class="yes-answer">YES</span></div>
            <div class="detail-answer">Details: Save approximately 20% of monthly income</div>
        </div>
    </div>

    <div class="section">
        <h2>Family Related Information</h2>
        <div class="subsection">
            <div class="question">1. Are you married or in a stable relationship?</div>
            <div class="answer"><span class="yes-answer">YES</span></div>
            <div class="detail-answer">Details: Married for 15 years</div>
        </div>
        <div class="subsection">
            <div class="question">2. Do you have any biological children?</div>
            <div class="answer"><span class="yes-answer">YES</span></div>
            <div class="detail-answer">Details: 2 children, ages 10 and 12</div>
        </div>
    </div>

    <div class="section">
        <h2>Social Worker Recommendation</h2>
        <p>The candidates show strong potential as adoptive parents. They have demonstrated financial stability, a healthy family environment, and commitment to child welfare. Recommend for manager review and approval.</p>
    </div>

    <div class="section">
        <h2>Assessment Generated By</h2>
        <p><strong>Social Worker:</strong> Sarah Johnson (SW001)</p>
        <p><strong>Date Generated:</strong> ${new Date().toLocaleString()}</p>
    </div>
</body>
</html>`;

      const assessments = await Assessment.insertMany([
        {
          staffId: 'SW001',
          staffName: 'Sarah Johnson',
          adoptiveParentId: 'AP0001',
          assessmentType: 'Comprehensive_Assessment',
          status: 'completed',
          submittedAt: new Date(),
          assessmentDate: new Date(),
          caseInfo: {
            fatherName: 'John Smith',
            motherName: 'Jane Smith',
            email: 'john.smith@example.com',
            phone: '1234567890'
          },
          assessmentData: {
            'Mental Health Information': {
              selectedOptions: {
                'yes-1': true,
                'no-2': true,
                'no-3': true
              },
              details: {
                '1': 'Mild anxiety disorder, managed with therapy and exercise'
              }
            },
            'Financial Information': {
              selectedOptions: {
                'yes-1': true,
                'yes-2': true,
                'yes-3': true
              },
              details: {
                '3': 'Save approximately 20% of monthly income'
              }
            },
            'Family Related Information': {
              selectedOptions: {
                'yes-1': true,
                'yes-2': true
              },
              details: {
                '1': 'Married for 15 years',
                '2': '2 children, ages 10 and 12'
              }
            }
          },
          socialWorkerRecommendation: 'The candidates show strong potential as adoptive parents. They have demonstrated financial stability, a healthy family environment, and commitment to child welfare.',
          pdfContent: sampleHtmlContent('AP0001', 'John Smith', 'Jane Smith')
        },
        {
          staffId: 'SW002',
          staffName: 'Ahmed Mohamed',
          adoptiveParentId: 'AP0002',
          assessmentType: 'Comprehensive_Assessment',
          status: 'completed',
          submittedAt: new Date(),
          assessmentDate: new Date(),
          caseInfo: {
            fatherName: 'Ahmed Hassan',
            motherName: 'Fatima Hassan',
            email: 'ahmed.hassan@example.com',
            phone: '5555555555'
          },
          assessmentData: {
            'Mental Health Information': {
              selectedOptions: {
                'no-1': true,
                'no-2': true,
                'no-3': true
              },
              details: {}
            },
            'Financial Information': {
              selectedOptions: {
                'yes-1': true,
                'yes-2': true,
                'yes-3': true
              },
              details: {
                '2': 'Successful business owner'
              }
            },
            'Family Related Information': {
              selectedOptions: {
                'yes-1': true,
                'no-2': true
              },
              details: {
                '1': 'Married for 20 years'
              }
            }
          },
          socialWorkerRecommendation: 'Excellent candidates with strong financial position and stable family background. No mental health concerns.',
          pdfContent: sampleHtmlContent('AP0002', 'Ahmed Hassan', 'Fatima Hassan')
        }
      ]);

      console.log(`✅ Created ${assessments.length} assessments with PDF content`);
      console.log('\n📋 Sample Data Created:');
      console.log('   Parent 1: John Smith & Jane Smith (AP0001)');
      console.log('   Parent 2: Ahmed Hassan & Fatima Hassan (AP0002)');
      console.log('\n✨ You can now test the PDF review feature in the Manager Assessment page!');

    } catch (error) {
      console.error('❌ Error:', error.message);
    } finally {
      mongoose.connection.close();
      process.exit(0);
    }
  })
  .catch(error => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
