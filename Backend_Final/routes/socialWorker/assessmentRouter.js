import express from 'express';
const router = express.Router();
import {
  createAssessment,
  submitAssessment,
  getAssessmentsForReview,
  managerActionOnAssessment,
  getAssessmentsByAdoptiveParent,
  getAssessmentsByStaff,
  updateAssessment,
  deleteAssessment
} from '../../controllers/socialWorker/assessmentController.js';

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Assessment router is working!' });
});

// POST - Create new assessment
router.post('/Create_Assessment', createAssessment);

// POST - Submit assessment with approve/deny action
router.post('/submitAssessment', submitAssessment);

// GET - Get assessments for manager review
router.get('/getAssessmentsForReview', getAssessmentsForReview);

// PATCH - Manager action on assessment
router.patch('/managerAction/:assessmentId', managerActionOnAssessment);

// GET - Get assessments by adoptive parent
router.get('/getAssessmentsByAdoptiveParent/:adoptiveParentId', getAssessmentsByAdoptiveParent);

// GET - Get assessments by staff
router.get('/getAssessmentsByStaff/:staffId', getAssessmentsByStaff);

// PATCH - Update assessment
router.patch('/Update_Assessment/:id', updateAssessment);

// DELETE - Delete assessment
router.delete('/Delete_Assessment/:id', deleteAssessment);

export default router;
