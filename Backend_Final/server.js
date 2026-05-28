import 'dotenv/config';
import express from 'express'; 
import dotenv from 'dotenv'; 
import connectDB from "./config/connectDB.js"; 
import bodyParser from 'body-parser';
import orphanageManagerApp from './app/orphanageManagerApp.js';
import socialWorkerApp from './app/socialWorkerApp.js'; 
import systemAdminApp from './app/systemAdminApp.js';
import {v2 as cloudinary} from 'cloudinary';
import staffRouter from './routes/systemAdmin/staffRouter.js';
import { getChildProfile } from './controllers/orphanageManager/childProfileController.js';
import cors from 'cors';
import authRouter from "./routes/authRouter.js";
import syncRouter from "./routes/syncRouter.js";
import Staff from './models/staffModel.js';
import AdoptiveParent from './models/adoptiveParentModel.js';
import Case from './models/CaseModel.js';

dotenv.config();
connectDB();

const app = express();
const PORT = 3000; // Auth server port
const PORT1 = process.env.ORPHANAGE_MANAGER_PORT || 3008;
const PORT2 = process.env.SOCIAL_WORKER_PORT || 3006;
const PORT3 = process.env.SYSTEM_ADMIN_PORT || 3007;

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:5175',
  'http://localhost:8081',  // Expo web (mobile app running in browser)
  'http://localhost:8082',  // Expo web alternate port
  'http://localhost:19006', // Expo web legacy port
  'http://10.0.2.2:3000',  // Android emulator
];
const corsOptions = {
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Apply middleware to main app
app.use(express.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(cors(corsOptions));

// Mount auth routes on the main app
app.use('/marefiya/api', authRouter);

// Mount sync routes for mobile app integration
app.use('/marefiya/api/sync', syncRouter);

// ── AdoptiveParentCaseLog CRUD — registered BEFORE socialWorkerApp ────────────
app.get('/marefiya/api/socialWorker/getAdoptiveParentCaseLog', async (req, res) => {
  try {
    const { default: CaseLogModel } = await import('./models/adoptiveParentCaseLogModel.js');
    const logs = await CaseLogModel.find().select('parentCaseLogId caseId pCaseLogDoc pDate pStatus pFileName');
    const result = logs.map(l => ({
      parentCaseLogId: l.parentCaseLogId || l._id.toString(),
      caseId: l.caseId,
      pCaseLogDoc: l.pCaseLogDoc,
      pDate: l.pDate,
      pStatus: l.pStatus,
      pFileName: l.pFileName,
    }));
    res.status(200).json({ status: 'success', message: 'Fetched successfully', data: { AdoptiveParentCaseLog: result } });
  } catch (error) {
    console.error('ERROR: getAdoptiveParentCaseLog:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.post('/marefiya/api/socialWorker/Create_AdoptiveParentCaseLog', async (req, res) => {
  try {
    const { caseId, pCaseLogDoc, pStatus, pFileName } = req.body;
    if (!pCaseLogDoc) {
      return res.status(400).json({ status: 'error', message: 'pCaseLogDoc is required.' });
    }
    const { default: CaseLogModel } = await import('./models/adoptiveParentCaseLogModel.js');
    const newLog = new CaseLogModel({ caseId, pCaseLogDoc, pStatus, pFileName });
    const saved = await newLog.save();
    res.status(200).json({ status: 'success', message: 'Case log created', data: { adoptiveParentCaseLog: saved } });
  } catch (error) {
    console.error('ERROR: Create_AdoptiveParentCaseLog:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.put('/marefiya/api/socialWorker/Update_AdoptiveParentCaseLog/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { default: CaseLogModel } = await import('./models/adoptiveParentCaseLogModel.js');
    const mongoose = await import('mongoose');
    const query = mongoose.default.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { parentCaseLogId: id };
    const updated = await CaseLogModel.findOneAndUpdate(query, { $set: req.body }, { new: true });
    if (!updated) return res.status(404).json({ status: 'error', message: 'Case log not found' });
    res.status(200).json({ status: 'success', message: 'Updated', data: { adoptiveParentCaseLog: updated } });
  } catch (error) {
    console.error('ERROR: Update_AdoptiveParentCaseLog:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.delete('/marefiya/api/socialWorker/Delete_AdoptiveParentCaseLog/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { default: CaseLogModel } = await import('./models/adoptiveParentCaseLogModel.js');
    const mongoose = await import('mongoose');
    const query = mongoose.default.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { parentCaseLogId: id };
    const result = await CaseLogModel.deleteOne(query);
    if (result.deletedCount === 0) {
      return res.status(404).json({ status: 'error', message: 'Case log not found' });
    }
    res.status(200).json({ status: 'success', message: 'Deleted successfully' });
  } catch (error) {
    console.error('ERROR: Delete_AdoptiveParentCaseLog:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});
// ─────────────────────────────────────────────────────────────────────────────

// ── Get Appointments — registered BEFORE socialWorkerApp so port 3000 handles it ─
app.get('/marefiya/api/socialWorker/getAppointment', async (req, res) => {  try {
    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const appointments = await AppointmentModel.find().select('appointmentId staffId appointmentTitle appointmentDescription appointmentDate');
    const result = appointments.map(appt => ({
      appointmentId: appt.appointmentId || appt._id.toString(),
      staffId: appt.staffId,
      appointmentTitle: appt.appointmentTitle,
      appointmentDescription: appt.appointmentDescription,
      appointmentDate: appt.appointmentDate,
    }));
    res.status(200).json({ status: 'success', message: 'Appointment fetched Successfully', data: { appointment: result } });
  } catch (error) {
    console.error('ERROR: Failed to fetch appointments:', error);
    res.status(500).json({ status: 'error', message: 'Failed to Fetch appointment.', error: error.message });
  }
});

// ── Update Appointment ────────────────────────────────────────────────────────
app.patch('/marefiya/api/socialWorker/Update_Appointment/:appointmentId', async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const mongoose = await import('mongoose');

    // Find by custom appointmentId field first, fall back to _id
    const query = mongoose.default.Types.ObjectId.isValid(appointmentId)
      ? { $or: [{ appointmentId }, { _id: appointmentId }] }
      : { appointmentId };

    const updated = await AppointmentModel.findOneAndUpdate(
      query,
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 'error', message: 'Appointment not found' });
    }

    res.status(200).json({
      status: 'success',
      message: 'Appointment updated successfully',
      data: { appointment: updated },
    });
  } catch (error) {
    console.error('ERROR: Update_Appointment:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// ── Delete Appointment ────────────────────────────────────────────────────────
app.delete('/marefiya/api/socialWorker/Delete_Appointment/:appointmentId', async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const mongoose = await import('mongoose');

    // Try custom appointmentId field first, fall back to _id
    let result = await AppointmentModel.deleteOne({ appointmentId });
    if (result.deletedCount === 0 && mongoose.default.Types.ObjectId.isValid(appointmentId)) {
      result = await AppointmentModel.deleteOne({ _id: appointmentId });
    }

    if (result.deletedCount === 0) {
      return res.status(404).json({ status: 'error', message: 'Appointment not found' });
    }

    res.status(200).json({ status: 'success', message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('ERROR: Delete_Appointment:', error);
    res.status(500).json({ status: 'error', message: error.message });
  }
});
// ─────────────────────────────────────────────────────────────────────────────

// ── Create Appointment with mobile sync ──────────────────────────────────────
// Registered BEFORE socialWorkerApp so this handler takes priority on port 3000.
app.post('/marefiya/api/socialWorker/Create_Appointment', async (req, res) => {
  try {
    const { staffId, appointmentTitle, appointmentDescription, appointmentDate } = req.body;

    if (!staffId || !appointmentTitle) {
      return res.status(400).json({ status: 'error', message: 'staffId and appointmentTitle are required' });
    }

    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const { default: Assessment } = await import('./models/assessmentModel.js');
    const { default: AdoptiveParent } = await import('./models/adoptiveParentModel.js');
    const { default: Case } = await import('./models/CaseModel.js');

    // Duplicate guard — one appointment per case title
    const existing = await AppointmentModel.findOne({
      appointmentTitle: { $regex: new RegExp(`^${appointmentTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }
    });
    if (existing) {
      return res.status(409).json({
        status: 'error',
        message: `An appointment already exists for case "${appointmentTitle}".`
      });
    }

    // 1. Save the appointment
    const newAppointment = new AppointmentModel({
      staffId,
      appointmentTitle,
      appointmentDescription: appointmentDescription || '',
      appointmentDate: appointmentDate || '',
    });
    const saved = await newAppointment.save();
    console.log('DEBUG: Appointment saved:', saved.appointmentId);

    // 2. Sync: find the assessment for this staff member and update its caseInfo
    //    so the mobile Feedback lookup can find it by email/phone.
    //    Also store the socialWorkerHomeVisit on the assessment.
    try {
      // Find the case assigned to this staff member to get the adoptiveParentId
      const assignedCase = await Case.findOne({ staffId }).sort({ _id: -1 });

      if (assignedCase && assignedCase.adoptiveParentId) {
        // Get the adoptive parent's email and phone
        const parent = await AdoptiveParent.findOne({
          adoptiveParentId: assignedCase.adoptiveParentId
        });

        const parentEmail = parent?.f_email || parent?.m_email || '';
        const parentPhone = String(parent?.f_phoneNumber || parent?.m_phoneNumber || '');

        // Find the assessment for this staff/parent and update caseInfo + socialWorkerHomeVisit
        const assessment = await Assessment.findOne({
          staffId,
          adoptiveParentId: assignedCase.adoptiveParentId
        }).sort({ updatedAt: -1 });

        if (assessment) {
          await Assessment.findByIdAndUpdate(
            assessment._id,
            {
              $set: {
                'caseInfo.email': parentEmail,
                'caseInfo.phone': parentPhone,
                'caseInfo.fatherName': parent
                  ? `${parent.f_firstName || ''} ${parent.f_middleName || ''}`.trim()
                  : '',
                'caseInfo.motherName': parent
                  ? `${parent.m_firstName || ''} ${parent.m_middleName || ''}`.trim()
                  : '',
                socialWorkerHomeVisit: {
                  appointmentId: saved.appointmentId,
                  appointmentDate: saved.appointmentDate,
                  appointmentTitle: saved.appointmentTitle,
                  appointmentDescription: saved.appointmentDescription,
                  staffId: saved.staffId,
                },
                updatedAt: new Date()
              }
            },
            { runValidators: false }
          );
          console.log('DEBUG: Assessment caseInfo + socialWorkerHomeVisit synced for:', assessment._id);
        } else {
          console.log('DEBUG: No assessment found for staffId:', staffId, 'adoptiveParentId:', assignedCase.adoptiveParentId);
        }
      } else {
        console.log('DEBUG: No case found for staffId:', staffId);
      }
    } catch (syncErr) {
      // Sync failure must NOT block the appointment save response
      console.error('WARN: Failed to sync appointment to assessment caseInfo:', syncErr.message);
    }

    res.status(200).json({
      status: 'success',
      message: 'Appointment Created Successfully',
      data: { appointment: saved }
    });

  } catch (error) {
    console.error('ERROR: Failed to create appointment:', error);
    res.status(500).json({ status: 'error', message: 'Failed to create Appointment.', error: error.message });
  }
});
// ─────────────────────────────────────────────────────────────────────────────

// Mount social worker sub-app AFTER the direct routes above so the direct
// handlers (getAppointment, Create_Appointment) take priority on port 3000.
app.use('/marefiya/api/socialWorker', socialWorkerApp);

// Temporarily add assessment route directly to server.js
app.post('/marefiya/api/socialWorker/Create_Assessment', async (req, res) => {
  try {
    console.log('=== ASSESSMENT SUBMISSION DEBUG ===');
    console.log('Request body:', req.body);
    console.log('Request body keys:', Object.keys(req.body));
    
    const { 
      staffId, 
      adoptiveParentId, 
      assessmentType, 
      responses, 
      assessmentDate, 
      status, 
      staffName,
      assessmentData,
      socialWorkerRecommendation,
      additionalNotes,
      action,
      pdfContent
    } = req.body;
    
    console.log('Extracted fields:');
    console.log('- staffId:', staffId);
    console.log('- adoptiveParentId:', adoptiveParentId);
    console.log('- assessmentType:', assessmentType);
    console.log('- staffName:', staffName);
    console.log('- responses:', responses);
    console.log('- assessmentData:', assessmentData);
    console.log('- socialWorkerRecommendation:', socialWorkerRecommendation);
    console.log('- additionalNotes:', additionalNotes);
    console.log('- action:', action);
    console.log('- pdfContent length:', pdfContent?.length || 0);
    console.log('- assessmentDate:', assessmentDate);
    console.log('- status:', status);

    // Validate required fields
    if (!staffId || !adoptiveParentId || !assessmentType || !staffName) {
      console.log('VALIDATION FAILED - Missing fields:');
      console.log('- staffId missing:', !staffId);
      console.log('- adoptiveParentId missing:', !adoptiveParentId);
      console.log('- assessmentType missing:', !assessmentType);
      console.log('- staffName missing:', !staffName);
      
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: staffId, adoptiveParentId, assessmentType, staffName',
        missing: {
          staffId: !staffId,
          adoptiveParentId: !adoptiveParentId,
          assessmentType: !assessmentType,
          staffName: !staffName
        }
      });
    }

    // Import Assessment model
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      // Check if assessment already exists and is completed for this parent
      Assessment.findOne({
        adoptiveParentId: adoptiveParentId,
        assessmentType: 'Comprehensive_Assessment',
        status: { $in: ['completed', 'approved', 'denied', 'manager_approved', 'manager_denied'] }
      }).then((existingCompletedAssessment) => {
        if (existingCompletedAssessment) {
          console.log('COMPLETED ASSESSMENT ALREADY EXISTS - BLOCKING SUBMISSION');
          return res.status(409).json({
            status: 'error',
            message: 'Assessment already completed for this parent. No further submissions allowed.',
            data: {
              existingAssessment: {
                id: existingCompletedAssessment._id,
                status: existingCompletedAssessment.status,
                submittedAt: existingCompletedAssessment.submittedAt,
                action: existingCompletedAssessment.action
              }
            }
          });
        }

        // Create new assessment with complete data
        const newAssessment = new Assessment({
          staffId,
          staffName,
          adoptiveParentId,
          assessmentType,
          responses: responses || {},
          assessmentData: assessmentData || {}, // Save detailed assessment data
          socialWorkerRecommendation: socialWorkerRecommendation || '',
          additionalNotes: additionalNotes || '',
          action: action || 'approve',
          pdfContent: pdfContent || '', // Save PDF content in database
          assessmentDate: assessmentDate || new Date(),
          status: status || 'completed',
          submittedAt: new Date()
        });

        // Save to database
        console.log('DEBUG: Attempting to save assessment to database...');
        console.log('DEBUG: Assessment object before save:', JSON.stringify(newAssessment, null, 2));
        
        newAssessment.save().then((savedAssessment) => {
          console.log('DEBUG: Assessment saved successfully!');
          console.log('DEBUG: Saved assessment ID:', savedAssessment._id);
          console.log('DEBUG: Saved assessment data keys:', Object.keys(savedAssessment.assessmentData || {}));
          
          res.status(201).json({
            status: 'success',
            message: 'Assessment created successfully',
            data: {
              assessment: savedAssessment
            }
          });
        }).catch((error) => {
          console.error('ERROR: Failed to save assessment to database:');
          console.error('Error details:', error);
          console.error('Error message:', error.message);
          console.error('Validation errors:', error.errors);
          
          res.status(500).json({
            status: 'error',
            message: 'Failed to save assessment to database',
            error: error.message,
            details: error.errors
          });
        });
      }).catch((error) => {
        console.error('Error checking for existing completed assessment:', error);
        res.status(500).json({
          status: 'error',
          message: 'Database error while checking existing assessments',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });

  } catch (error) {
    console.error('Error creating assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Add GET routes for manager assessment endpoints
app.get('/marefiya/api/socialWorker/getAssessmentsForReview', async (req, res) => {
  try {
    console.log('=== GET ASSESSMENTS FOR REVIEW DEBUG ===');
    
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      Assessment.find({ 
        status: { $in: ['approved', 'denied'] }
      })
      .sort({ submittedAt: -1 })
      .then((assessments) => {
        console.log('Found assessments for review:', assessments.length);
        res.status(200).json({
          status: 'success',
          data: {
            assessments: assessments
          }
        });
      })
      .catch((error) => {
        console.error('Error fetching assessments:', error);
        res.status(500).json({
          status: 'error',
          message: 'Failed to fetch assessments',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });
  } catch (error) {
    console.error('Error in getAssessmentsForReview:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

app.get('/marefiya/api/socialWorker/getAssessmentsByAdoptiveParent/:adoptiveParentId', async (req, res) => {
  try {
    console.log('=== GET ASSESSMENTS BY ADOPTIVE PARENT DEBUG ===');
    const { adoptiveParentId } = req.params;
    console.log('Looking for assessments with adoptiveParentId:', adoptiveParentId);

    const { default: Assessment } = await import('./models/assessmentModel.js');

    // Do NOT populate staffId — it is stored as a plain string, not an ObjectId ref
    const assessments = await Assessment.find({ adoptiveParentId }).sort({ createdAt: -1 });

    console.log('Found assessments:', assessments.length);
    res.status(200).json({
      status: 'success',
      data: { assessments }
    });
  } catch (error) {
    console.error('Error in getAssessmentsByAdoptiveParent:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch assessments',
      error: error.message
    });
  }
});

// Add UPDATE assessment endpoint for individual assessments
app.put('/marefiya/api/socialWorker/Update_Assessment', async (req, res) => {
  try {
    console.log('=== UPDATE ASSESSMENT DEBUG ===');
    console.log('Request body:', req.body);
    
    const { staffId, adoptiveParentId, assessmentType, responses, staffName } = req.body;
    
    console.log('Extracted fields:');
    console.log('- staffId:', staffId);
    console.log('- adoptiveParentId:', adoptiveParentId);
    console.log('- assessmentType:', assessmentType);
    console.log('- staffName:', staffName);

    // Validate required fields
    if (!staffId || !adoptiveParentId || !assessmentType || !staffName) {
      console.log('VALIDATION FAILED - Missing fields:');
      console.log('- staffId missing:', !staffId);
      console.log('- adoptiveParentId missing:', !adoptiveParentId);
      console.log('- assessmentType missing:', !assessmentType);
      console.log('- staffName missing:', !staffName);
      
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: staffId, adoptiveParentId, assessmentType, staffName'
      });
    }

    console.log('Looking for existing assessment...');
    
    // Import Assessment model
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      // Find existing assessment for this case and staff
      Assessment.findOne({
        staffId: staffId,
        adoptiveParentId: adoptiveParentId,
        assessmentType: 'Comprehensive_Assessment'
      }).then((existingAssessment) => {
        console.log('Found existing assessment:', existingAssessment);
        
        if (!existingAssessment) {
          // If no existing assessment, create new one
          console.log('No existing assessment found, creating new one');
          const newAssessment = new Assessment({
            staffId,
            staffName,
            adoptiveParentId,
            assessmentType: 'Comprehensive_Assessment',
            responses: {
              [assessmentType]: responses
            },
            assessmentDate: new Date(),
            status: 'in_progress'
          });

          newAssessment.save().then((savedAssessment) => {
            console.log('New assessment created:', savedAssessment);
            res.status(201).json({
              status: 'success',
              message: 'Assessment created successfully',
              data: {
                assessment: savedAssessment
              }
            });
          }).catch((error) => {
            console.error('Error saving new assessment:', error);
            res.status(500).json({
              status: 'error',
              message: 'Failed to create assessment',
              error: error.message
            });
          });
        } else {
          // Update existing assessment
          console.log('Found existing assessment, updating...');
          console.log('Current responses:', existingAssessment.responses);
          console.log('Received responses:', responses);
          
          // Update or add the specific assessment section with proper structure
          existingAssessment.responses[assessmentType] = {
            selectedOptions: responses.selectedOptions || {},
            details: responses.details || {},
            completed: responses.completed || false,
            timestamp: responses.timestamp || new Date().toISOString()
          };
          
          // CRITICAL: Update the assessmentData field with the complete assessment data
          if (assessmentData && Object.keys(assessmentData).length > 0) {
            console.log('DEBUG: Updating assessmentData with:', Object.keys(assessmentData));
            existingAssessment.assessmentData = assessmentData;
          }
          
          console.log('Updated responses:', existingAssessment.responses);
          console.log('Updated assessmentData keys:', Object.keys(existingAssessment.assessmentData || {}));
          
          // Calculate completion progress
          const completedSections = Object.keys(existingAssessment.responses).filter(key => {
            const section = existingAssessment.responses[key];
            console.log(`Checking section ${key}:`, section);
            console.log(`Section ${key} completed:`, section?.completed);
            return section && section.completed === true;
          }).length;
          
          console.log('Completed sections count:', completedSections);
          
          existingAssessment.completionProgress = {
            sectionsCompleted: completedSections,
            totalSections: 7,
            percentage: Math.round((completedSections / 7) * 100)
          };
          
          console.log('New completionProgress:', existingAssessment.completionProgress);
          
          // Update status if all sections are completed
          if (completedSections === 7) {
            existingAssessment.status = status || 'completed';
            existingAssessment.action = action || 'approve';
            existingAssessment.socialWorkerRecommendation = socialWorkerRecommendation || '';
            existingAssessment.additionalNotes = additionalNotes || '';
            existingAssessment.pdfContent = pdfContent || '';
            existingAssessment.submittedAt = new Date();
          }
          
          existingAssessment.updatedAt = new Date();
          
          console.log('DEBUG: Final assessment status:', existingAssessment.status);
          console.log('DEBUG: Final assessment action:', existingAssessment.action);
          
          existingAssessment.save().then((updatedAssessment) => {
            console.log('Assessment updated successfully:', updatedAssessment);
            res.status(200).json({
              status: 'success',
              message: 'Assessment updated successfully',
              data: {
                assessment: updatedAssessment,
                completionProgress: updatedAssessment.completionProgress
              }
            });
          }).catch((error) => {
            console.error('Error updating assessment:', error);
            res.status(500).json({
              status: 'error',
              message: 'Failed to update assessment',
              error: error.message
            });
          });
        }
      }).catch((error) => {
        console.error('Error finding existing assessment:', error);
        res.status(500).json({
          status: 'error',
          message: 'Database error',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });

  } catch (error) {
    console.error('Error updating assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Add GET endpoint to retrieve existing assessment data
app.get('/marefiya/api/socialWorker/Get_Assessment/:adoptiveParentId/:staffId', async (req, res) => {
  try {
    const { adoptiveParentId, staffId } = req.params;
    
    console.log('=== GET ASSESSMENT DEBUG ===');
    console.log('adoptiveParentId:', adoptiveParentId);
    console.log('staffId:', staffId);

    // Import Assessment model
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      // First check if there's already a completed assessment for this parent
      Assessment.findOne({
        adoptiveParentId: adoptiveParentId,
        assessmentType: 'Comprehensive_Assessment',
        status: { $in: ['completed', 'approved', 'denied', 'manager_approved', 'manager_denied'] }
      }).then((completedAssessment) => {
        if (completedAssessment) {
          console.log('Found completed assessment for parent:', completedAssessment);
          return res.status(200).json({
            status: 'success',
            message: 'Completed assessment found for this parent',
            data: {
              assessment: completedAssessment,
              responses: completedAssessment.responses,
              completionProgress: completedAssessment.completionProgress || { sectionsCompleted: 7, totalSections: 7, percentage: 100 },
              isCompleted: true,
              assessmentStatus: completedAssessment.status,
              submittedAt: completedAssessment.submittedAt,
              action: completedAssessment.action
            }
          });
        }

        // If no completed assessment, look for in-progress assessment for this staff member
        Assessment.findOne({
          adoptiveParentId: adoptiveParentId,
          staffId: staffId,
          assessmentType: 'Comprehensive_Assessment',
          status: { $in: ['in_progress', 'pending'] }
        }).then((inProgressAssessment) => {
          if (inProgressAssessment) {
            console.log('Found in-progress assessment:', inProgressAssessment);
            return res.status(200).json({
              status: 'success',
              message: 'In-progress assessment retrieved successfully',
              data: {
                assessment: inProgressAssessment,
                responses: inProgressAssessment.responses,
                completionProgress: inProgressAssessment.completionProgress || { sectionsCompleted: 0, totalSections: 7, percentage: 0 },
                isCompleted: false,
                assessmentStatus: inProgressAssessment.status
              }
            });
          }

          // No assessment found at all
          console.log('No assessment found for this case and staff member');
          res.status(404).json({
            status: 'error',
            message: 'No assessment found for this case',
            data: {
              isCompleted: false,
              assessmentStatus: 'not_started'
            }
          });
        }).catch((error) => {
          console.error('Error retrieving in-progress assessment:', error);
          res.status(500).json({
            status: 'error',
            message: 'Database error',
            error: error.message
          });
        });
      }).catch((error) => {
        console.error('Error retrieving completed assessment:', error);
        res.status(500).json({
          status: 'error',
          message: 'Database error',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });

  } catch (error) {
    console.error('Error retrieving assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Add cleanup endpoint to remove bad assessment data
app.delete('/marefiya/api/socialWorker/Cleanup_Assessment/:adoptiveParentId/:staffId', async (req, res) => {
  try {
    const { adoptiveParentId, staffId } = req.params;
    
    console.log('=== CLEANUP ASSESSMENT DEBUG ===');
    console.log('adoptiveParentId:', adoptiveParentId);
    console.log('staffId:', staffId);

    // Import Assessment model
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      Assessment.deleteMany({
        adoptiveParentId: adoptiveParentId,
        staffId: staffId
      }).then((result) => {
        console.log('Cleaned up assessments:', result);
        res.status(200).json({
          status: 'success',
          message: `Deleted ${result.deletedCount} assessment documents`,
          data: {
            deletedCount: result.deletedCount
          }
        });
      }).catch((error) => {
        console.error('Error cleaning up assessments:', error);
        res.status(500).json({
          status: 'error',
          message: 'Database error',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });

  } catch (error) {
    console.error('Error cleaning up assessments:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Add submitAssessment endpoint for final submission to manager
app.post('/marefiya/api/socialWorker/submitAssessment', async (req, res) => {
  try {
    console.log('=== SUBMIT ASSESSMENT TO MANAGER DEBUG ===');
    console.log('Request body:', req.body);
    
    const { adoptiveParentId, staffId, staffName, assessmentData, assessmentType, status, submittedAt, caseInfo, completionProgress, action } = req.body;
    
    console.log('Extracted fields:');
    console.log('- adoptiveParentId:', adoptiveParentId);
    console.log('- staffId:', staffId);
    console.log('- staffName:', staffName);
    console.log('- status:', status);
    console.log('- action:', action);
    console.log('- assessmentData keys:', assessmentData ? Object.keys(assessmentData) : 'undefined');

    // Validate required fields
    if (!adoptiveParentId || !staffId || !status) {
      console.log('VALIDATION FAILED - Missing fields');
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: adoptiveParentId, staffId, status'
      });
    }

    // Import Assessment model
    import('./models/assessmentModel.js').then(({ default: Assessment }) => {
      // Find existing assessment
      Assessment.findOne({
        adoptiveParentId: adoptiveParentId,
        staffId: staffId,
        assessmentType: 'Comprehensive_Assessment'
      }).then((existingAssessment) => {
        if (!existingAssessment) {
          console.log('No existing assessment found, creating one now for submission.');

          const newAssessment = new Assessment({
            staffId,
            staffName,
            adoptiveParentId,
            assessmentType: assessmentType || 'Comprehensive_Assessment',
            responses: assessmentData || {},
            assessmentData: assessmentData || {},
            socialWorkerRecommendation: req.body.socialWorkerRecommendation || '',
            additionalNotes: req.body.additionalNotes || '',
            action: action || 'approve',
            status: status || 'completed',
            submittedAt: submittedAt ? new Date(submittedAt) : new Date(),
            caseInfo: caseInfo || {},
            completionProgress: completionProgress || {},
            pdfContent: req.body.pdfContent || '',
            updatedAt: new Date(),
            createdAt: new Date()
          });

          return newAssessment.save().then((submittedAssessment) => {
            console.log('Assessment created and submitted successfully:', submittedAssessment._id);
            res.status(201).json({
              status: 'success',
              message: `Assessment ${action || 'submitted'} to manager successfully`,
              data: {
                assessment: submittedAssessment
              }
            });
          }).catch((error) => {
            console.error('Error creating assessment for submission:', error);
            res.status(500).json({
              status: 'error',
              message: 'Failed to create and submit assessment',
              error: error.message
            });
          });
        }

        console.log('Found existing assessment:', existingAssessment._id);
        
        // Update assessment status and submission details
        existingAssessment.status = status || existingAssessment.status || 'pending_review';
        existingAssessment.submittedAt = submittedAt ? new Date(submittedAt) : existingAssessment.submittedAt || new Date();
        existingAssessment.caseInfo = caseInfo || existingAssessment.caseInfo || {};
        existingAssessment.completionProgress = completionProgress || existingAssessment.completionProgress || {};
        existingAssessment.pdfContent = req.body.pdfContent || existingAssessment.pdfContent || '';
        existingAssessment.socialWorkerRecommendation = req.body.socialWorkerRecommendation || existingAssessment.socialWorkerRecommendation || '';
        existingAssessment.additionalNotes = req.body.additionalNotes || existingAssessment.additionalNotes || '';
        
        // Add action field to track approve/deny
        if (action) {
          existingAssessment.action = action;
        }
        
        // Update responses and assessment data if provided
        if (assessmentData && typeof assessmentData === 'object') {
          existingAssessment.responses = assessmentData;
          existingAssessment.assessmentData = assessmentData;
        }
        
        existingAssessment.updatedAt = new Date();
        
        existingAssessment.save().then((submittedAssessment) => {
          console.log('Assessment submitted successfully:', submittedAssessment._id);
          res.status(200).json({
            status: 'success',
            message: `Assessment ${action || 'submitted'} to manager successfully`,
            data: {
              assessment: submittedAssessment
            }
          });
        }).catch((error) => {
          console.error('Error submitting assessment:', error);
          res.status(500).json({
            status: 'error',
            message: 'Failed to submit assessment',
            error: error.message
          });
        });
      }).catch((error) => {
        console.error('Error finding assessment:', error);
        res.status(500).json({
          status: 'error',
          message: 'Database error',
          error: error.message
        });
      });
    }).catch((error) => {
      console.error('Error importing Assessment model:', error);
      res.status(500).json({
        status: 'error',
        message: 'Internal server error',
        error: error.message
      });
    });

  } catch (error) {
    console.error('Error submitting assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Mount orphanage manager routes on main app
app.use('/marefiya/api/orphanageManager', orphanageManagerApp);

// Add a test route
app.get('/marefiya/api/test', (req, res) => {
  res.json({ message: 'Test route is working!' });
});

// Add children endpoint to main server
app.get('/marefiya/api/children', getChildProfile);

// Add missing endpoints that frontend expects on port 3007
app.get('/marefiya/api/systemAdmin/workingStaff', async (req, res) => {
  try {
    const staffCount = await Staff.countDocuments();
    res.json({ status: 'success', data: { staffCount } });
  } catch (error) {
    console.error('Error fetching staff count:', error);
    res.status(500).json({ error: 'Failed to fetch staff count' });
  }
});

app.get('/marefiya/api/systemAdmin/ongoingCases', async (req, res) => {
  try {
    const ongoingCasesCount = await Case.countDocuments();
    res.json({ status: 'success', data: { ongoingCases: ongoingCasesCount } });
  } catch (error) {
    console.error('Error fetching ongoing cases:', error);
    res.status(500).json({ error: 'Failed to fetch ongoing cases' });
  }
});

app.get('/marefiya/api/systemAdmin/adaptiveParents', async (req, res) => {
  try {
    const adoptiveParentsCount = await AdoptiveParent.countDocuments();
    res.json({ status: 'success', data: { adaptiveParents: adoptiveParentsCount } });
  } catch (error) {
    console.error('Error fetching adoptive parents:', error);
    res.status(500).json({ error: 'Failed to fetch adoptive parents' });
  }
});

app.get('/marefiya/api/systemAdmin/getChildProfile', getChildProfile);

app.get('/marefiya/api/systemAdmin/getStaff', async (req, res) => {
  try {
    const staff = await Staff.find({});
    res.json({ status: 'success', data: { staff } });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
});

app.get('/marefiya/api/systemAdmin/getSocialWorker', async (req, res) => {
  try {
    const socialWorkers = await Staff.find({ role: 'Social Worker' });
    res.json({ status: 'success', data: { staff: socialWorkers } });
  } catch (error) {
    console.error('Error fetching social workers:', error);
    res.status(500).json({ error: 'Failed to fetch social workers' });
  }
});

app.post('/marefiya/api/systemAdmin/Create_Staff', async (req, res) => {
  try {
    const newStaff = new Staff(req.body);
    await newStaff.save();
    res.json({ status: 'success', data: { staff: newStaff } });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create staff' });
  }
});

// MANAGER ENDPOINTS - Add missing endpoints for manager to see assessments

// Get all assessments for manager
app.get('/marefiya/api/manager/getAssessments', async (req, res) => {
  try {
    console.log('DEBUG: Manager fetching all assessments...');
    
    // Import Assessment model
    const { default: Assessment } = await import('./models/assessmentModel.js');
    
    // Find all assessments
    const assessments = await Assessment.find({})
      .sort({ createdAt: -1 })
      .populate('adoptiveParentId', 'fatherName motherName email phone');
    
    console.log('DEBUG: Found assessments:', assessments.length);
    
    res.json({
      success: true,
      message: 'Assessments retrieved successfully',
      data: assessments
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch assessments:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch assessments',
      error: error.message
    });
  }
});

// Get assessment by ID for manager
app.get('/marefiya/api/manager/getAssessment/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Manager fetching assessment by ID:', req.params.assessmentId);
    
    const { assessmentId } = req.params;
    
    // Import Assessment model
    const { default: Assessment } = await import('./models/assessmentModel.js');
    
    // Find assessment
    const assessment = await Assessment.findById(assessmentId)
      .populate('adoptiveParentId', 'fatherName motherName email phone');
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    console.log('DEBUG: Assessment found:', assessment.assessmentId);
    
    res.json({
      success: true,
      message: 'Assessment retrieved successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch assessment',
      error: error.message
    });
  }
});

// Get assessment for specific case and staff


// Receive PDF from social worker
app.post('/marefiya/api/manager/receivePDF', async (req, res) => {
  try {
    console.log('DEBUG: Manager receiving PDF from social worker...');
    
    const { assessmentId, staffId, staffName, action, pdfContent, sentAt } = req.body;
    
    console.log('DEBUG: PDF received for assessment:', assessmentId);
    console.log('DEBUG: From staff:', staffName);
    console.log('DEBUG: Action:', action);
    console.log('DEBUG: PDF content length:', pdfContent?.length || 0);
    
    // Store PDF in database or file system
    const pdfRecord = {
      assessmentId: assessmentId,
      staffId: staffId,
      staffName: staffName,
      action: action,
      pdfContent: pdfContent,
      receivedAt: sentAt,
      receivedBy: 'Social Worker',
      status: 'received'
    };
    
    // Save PDF record to database
    const mongoose = await import('mongoose');
    await mongoose.connection.db.collection('managerPDFs').insertOne(pdfRecord);
    
    res.json({
      success: true,
      message: 'PDF received and stored successfully',
      data: pdfRecord
    });
    
  } catch (error) {
    console.error('ERROR: Failed to receive PDF:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to receive PDF',
      error: error.message
    });
  }
});

// Manager decision on assessment
app.post('/marefiya/api/manager/Accept_Assessment_And_Schedule_Appointment', async (req, res) => {
  try {
    console.log('DEBUG: Manager making decision on assessment...');

    const { assessmentId, managerId, managerDecision, managerComments, acceptedAt, appointment } = req.body;

    if (!assessmentId) {
      return res.status(400).json({ success: false, message: 'assessmentId is required' });
    }

    // Import models
    const { default: Assessment } = await import('./models/assessmentModel.js');
    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const mongoose = await import('mongoose');

    // Validate assessmentId is a valid ObjectId before querying
    if (!mongoose.default.Types.ObjectId.isValid(assessmentId)) {
      return res.status(400).json({ success: false, message: 'Invalid assessmentId format' });
    }

    // Find the existing assessment first
    const existingAssessment = await Assessment.findById(assessmentId);
    if (!existingAssessment) {
      return res.status(404).json({ success: false, message: 'Assessment not found' });
    }

    // --- Idempotency: if manager decision already saved, do NOT save again ---
    if (existingAssessment.managerDecision && existingAssessment.managerDecision !== 'pending') {
      console.log('DEBUG: Manager decision already exists, returning existing data without re-saving.');
      return res.json({
        success: true,
        message: 'Manager decision already recorded (no duplicate save)',
        data: existingAssessment,
        alreadyExists: true
      });
    }

    // Determine the new status
    const isApproved = managerDecision === 'approved' || managerDecision === 'approve';
    const newStatus = isApproved ? 'approved' : 'denied';

    // Fetch the latest social worker appointment (home visit) for this staff member
    let socialWorkerHomeVisitData = existingAssessment.socialWorkerHomeVisit || null;
    if (existingAssessment.staffId) {
      const swAppointment = await AppointmentModel
        .findOne({ staffId: existingAssessment.staffId })
        .sort({ _id: -1 });

      if (swAppointment) {
        socialWorkerHomeVisitData = {
          appointmentId: swAppointment.appointmentId,
          appointmentDate: swAppointment.appointmentDate,
          appointmentTitle: swAppointment.appointmentTitle,
          appointmentDescription: swAppointment.appointmentDescription,
          staffId: swAppointment.staffId,
        };
        console.log('DEBUG: Found social worker home visit appointment:', swAppointment.appointmentId);
      }
    }

    // Build the update object — only set date fields when they have a real value
    const updateFields = {
      status: newStatus,
      managerDecision: managerDecision,
      managerComments: managerComments || '',
      managerId: managerId || '',
      appointment: appointment || null,
      socialWorkerHomeVisit: socialWorkerHomeVisitData,
      updatedAt: new Date()
    };

    // Persist parentEmail/parentPhone into caseInfo so the mobile Feedback lookup
    // can always find this assessment by email, regardless of ID format differences
    if (req.body.parentEmail || req.body.parentPhone) {
      updateFields['caseInfo.email'] = req.body.parentEmail || existingAssessment.caseInfo?.email || '';
      updateFields['caseInfo.phone'] = req.body.parentPhone || existingAssessment.caseInfo?.phone || '';
    }

    // Only set acceptedAt / declinedAt when relevant — avoid casting null to Date
    if (isApproved) {
      updateFields.acceptedAt = acceptedAt ? new Date(acceptedAt) : new Date();
    } else {
      updateFields.declinedAt = new Date();
    }

    const updatedAssessment = await Assessment.findByIdAndUpdate(
      assessmentId,
      { $set: updateFields },
      { new: true, runValidators: false }
    );

    console.log('DEBUG: Assessment updated with manager decision:', updatedAssessment._id);

    res.json({
      success: true,
      message: 'Manager decision recorded successfully',
      data: updatedAssessment
    });

  } catch (error) {
    console.error('ERROR: Failed to record manager decision:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to record manager decision',
      error: error.message,
      stack: process.env.NODE_ENV !== 'production' ? error.stack : undefined
    });
  }
});

// Decline assessment
app.post('/marefiya/api/manager/Decline_Assessment', async (req, res) => {
  try {
    console.log('DEBUG: Manager declining assessment...');

    const { assessmentId, managerId, managerComments, declinedAt } = req.body;

    if (!assessmentId) {
      return res.status(400).json({ success: false, message: 'assessmentId is required' });
    }

    const { default: Assessment } = await import('./models/assessmentModel.js');
    const mongoose = await import('mongoose');

    if (!mongoose.default.Types.ObjectId.isValid(assessmentId)) {
      return res.status(400).json({ success: false, message: 'Invalid assessmentId format' });
    }

    // Find first so we can check idempotency
    const existingAssessment = await Assessment.findById(assessmentId);
    if (!existingAssessment) {
      return res.status(404).json({ success: false, message: 'Assessment not found' });
    }

    // --- Idempotency: do NOT save again if already decided ---
    if (existingAssessment.managerDecision && existingAssessment.managerDecision !== 'pending') {
      console.log('DEBUG: Manager decision already exists, skipping duplicate decline save.');
      return res.json({
        success: true,
        message: 'Manager decision already recorded (no duplicate save)',
        data: existingAssessment,
        alreadyExists: true
      });
    }

    const updatedAssessment = await Assessment.findByIdAndUpdate(
      assessmentId,
      {
        $set: {
          status: 'denied',
          managerDecision: 'deny',
          managerComments: managerComments || '',
          managerId: managerId || '',
          declinedAt: declinedAt ? new Date(declinedAt) : new Date(),
          updatedAt: new Date()
        }
      },
      { new: true, runValidators: false }
    );

    console.log('DEBUG: Assessment declined:', updatedAssessment._id);

    res.json({
      success: true,
      message: 'Assessment declined successfully',
      data: updatedAssessment
    });

  } catch (error) {
    console.error('ERROR: Failed to decline assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to decline assessment',
      error: error.message,
      stack: process.env.NODE_ENV !== 'production' ? error.stack : undefined
    });
  }
});

// Get manager decision for a parent (used by mobile app Feedback section)
app.get('/marefiya/api/manager/decision', async (req, res) => {
  try {
    const { email, phone, parentId } = req.query;
    console.log('DEBUG: Querying manager decision for parent:', { email, phone, parentId });

    if (!email && !phone && !parentId) {
      return res.status(400).json({ success: false, message: 'Please provide email, phone, or parentId' });
    }

    const { default: Assessment } = await import('./models/assessmentModel.js');
    const { default: AppointmentModel } = await import('./models/appointmentModel.js');
    const { default: AdoptiveParent } = await import('./models/adoptiveParentModel.js');

    // --- Step 1: Verify email and phone match the correct parent/case ---
    // Only enforce if BOTH are provided and the parent exists in AdoptiveParent collection
    let verifiedAdoptiveParentId = null;
    if (email && email !== 'undefined' && phone && phone !== 'undefined') {
      const cleanPhone = String(phone).replace(/\D/g, '');
      const parentRecord = await AdoptiveParent.findOne({
        $or: [{ f_email: email }, { m_email: email }]
      });

      if (parentRecord) {
        const fPhone = String(parentRecord.f_phoneNumber || '').replace(/\D/g, '');
        const mPhone = String(parentRecord.m_phoneNumber || '').replace(/\D/g, '');
        const phoneMatches =
          fPhone === cleanPhone || mPhone === cleanPhone ||
          fPhone.endsWith(cleanPhone) || mPhone.endsWith(cleanPhone) ||
          cleanPhone.endsWith(fPhone) || cleanPhone.endsWith(mPhone);

        if (!phoneMatches) {
          console.log('DEBUG: Email found but phone does not match — rejecting request');
          return res.status(403).json({
            success: false,
            message: 'Email and phone number do not match the same parent record'
          });
        }
        verifiedAdoptiveParentId = parentRecord.adoptiveParentId;
        console.log('DEBUG: Email and phone verified, adoptiveParentId:', verifiedAdoptiveParentId);
      }
    }

    // --- Step 2: Build a broad set of search conditions ---
    // The mobile app sends a Convex _id as parentId which won't match MongoDB adoptiveParentId,
    // so we rely primarily on email and phone matching caseInfo fields.
    const findConditions = [];

    // If we resolved a real MongoDB adoptiveParentId from email+phone, use it first
    if (verifiedAdoptiveParentId) {
      findConditions.push({ adoptiveParentId: verifiedAdoptiveParentId });
    }

    // Also try the parentId as-is (in case it IS a MongoDB adoptiveParentId)
    if (parentId && parentId !== 'undefined') {
      findConditions.push({ adoptiveParentId: parentId });
    }

    // Email-based lookups — most reliable cross-system key
    if (email && email !== 'undefined') {
      findConditions.push({ 'caseInfo.email': email });
      // Some assessments store email directly as adoptiveParentId (legacy)
      findConditions.push({ adoptiveParentId: email });
    }

    // Phone-based lookups
    if (phone && phone !== 'undefined') {
      const cleanPhone = String(phone).replace(/\D/g, '');
      findConditions.push({ 'caseInfo.phone': phone });
      findConditions.push({ 'caseInfo.phone': cleanPhone });
    }

    if (findConditions.length === 0) {
      return res.status(400).json({ success: false, message: 'No valid query parameters provided' });
    }

    // Find the most recently updated assessment matching any condition
    let assessment = await Assessment.findOne({ $or: findConditions }).sort({ updatedAt: -1 });

    // --- Step 3: Fallback — if still not found and we have email, search ALL assessments
    // and match by email stored in caseInfo (handles cases where caseInfo was populated later)
    if (!assessment && email && email !== 'undefined') {
      console.log('DEBUG: Primary search failed, trying broad email fallback...');
      assessment = await Assessment.findOne({
        $or: [
          { 'caseInfo.email': { $regex: email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' } },
        ]
      }).sort({ updatedAt: -1 });
    }

    if (!assessment) {
      console.log('DEBUG: No assessment found for conditions:', JSON.stringify(findConditions));
      return res.status(404).json({ success: false, message: 'No assessment found for this parent' });
    }

    console.log('DEBUG: Found assessment:', assessment._id, 'status:', assessment.status, 'managerDecision:', assessment.managerDecision);

    // --- Step 4: Fetch social worker appointment ---
    let socialWorkerCase = null;
    let scheduleHomeVisit = assessment.socialWorkerHomeVisit || null;

    if (assessment.staffId) {
      const swAppointment = await AppointmentModel
        .findOne({ staffId: assessment.staffId })
        .sort({ _id: -1 });

      if (swAppointment) {
        socialWorkerCase = {
          appointmentId: swAppointment.appointmentId,
          title: swAppointment.appointmentTitle,
          description: swAppointment.appointmentDescription,
          date: swAppointment.appointmentDate,
          staffId: swAppointment.staffId,
        };

        if (!scheduleHomeVisit || !scheduleHomeVisit.appointmentId) {
          scheduleHomeVisit = {
            appointmentId: swAppointment.appointmentId,
            appointmentDate: swAppointment.appointmentDate,
            appointmentTitle: swAppointment.appointmentTitle,
            appointmentDescription: swAppointment.appointmentDescription,
            staffId: swAppointment.staffId,
          };
        }
      }
    }

    // --- Step 5: Build response ---
    const managerDecisionValue = assessment.managerDecision ||
      (assessment.status === 'approved' ? 'approved' :
        assessment.status === 'denied' ? 'denied' : 'pending');

    res.json({
      success: true,
      data: {
        assessmentId: assessment._id,
        status: assessment.status,
        managerDecision: managerDecisionValue,
        managerComments: assessment.managerComments || assessment.managerNotes || '',
        socialWorkerCase: socialWorkerCase,
        childPicking: {
          date: assessment.appointment?.date || '',
          time: assessment.appointment?.time || '',
          notes: assessment.appointment?.notes || '',
          scheduledWith: assessment.appointment?.scheduledWith || '',
        },
        scheduleHomeVisit: {
          appointmentId: scheduleHomeVisit?.appointmentId || '',
          appointmentDate: scheduleHomeVisit?.appointmentDate || '',
          appointmentTitle: scheduleHomeVisit?.appointmentTitle || '',
          appointmentDescription: scheduleHomeVisit?.appointmentDescription || '',
          staffId: scheduleHomeVisit?.staffId || '',
        },
        acceptedAt: assessment.acceptedAt,
        declinedAt: assessment.declinedAt,
        updatedAt: assessment.updatedAt
      }
    });
  } catch (error) {
    console.error('ERROR: Failed to fetch manager decision:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// Start auth server
const authServer = app.listen(PORT, '0.0.0.0', () => {
  console.log(`AUTH_SERVER running on port ${PORT}`);
});

authServer.on('error', (err) => {
  console.error('Auth server error:', err);
});

// Only start other servers if specifically needed
// orphanageManagerApp.listen(PORT1, '0.0.0.0', () => { 
//   console.log(`MAREFIYA_ORPHANAGE_MANAGER PORT ${PORT1}...`); 
// });

// socialWorkerApp.listen(PORT2, '0.0.0.0', () => { 
//   console.log(`MAREFIYA_SOCIAL_WORKER PORT ${PORT2}...`); 
// });

// systemAdminApp.listen(PORT3, '0.0.0.0', () => { 
//   console.log(`MAREFIYA_SYSTEM_ADMIN PORT ${PORT3}...`); 
// });
