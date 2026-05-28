// UPDATED MANAGER ENDPOINTS WITH COMPREHENSIVE SCHEMA
// These endpoints use the new detailed assessment schema

const express = require('express');
const mongoose = require('mongoose');
const { ComprehensiveAssessment } = require('./assessment-schema');

const router = express.Router();

// Create or Update Comprehensive Assessment
router.post('/marefiya/api/manager/createAssessment', async (req, res) => {
  try {
    console.log('DEBUG: Creating comprehensive assessment...');
    
    const {
      adoptiveParentId,
      staffId,
      staffName,
      assessmentType = 'Comprehensive_Assessment',
      sections = []
    } = req.body;
    
    // Generate unique assessment ID
    const assessmentId = `ASSESS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Create comprehensive assessment
    const assessment = new ComprehensiveAssessment({
      assessmentId,
      adoptiveParentId,
      staffId,
      staffName,
      assessmentType,
      sections: sections.map((section, index) => ({
        sectionName: section.sectionName,
        sectionOrder: index + 1,
        questions: section.questions || [],
        completed: section.completed || false,
        completedAt: section.completedAt,
        score: section.score || 0
      }))
    });
    
    await assessment.save();
    
    console.log('DEBUG: Comprehensive assessment created:', assessmentId);
    
    res.json({
      success: true,
      message: 'Comprehensive assessment created successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to create comprehensive assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create comprehensive assessment',
      error: error.message
    });
  }
});

// Update Question Answer in Assessment
router.put('/marefiya/api/manager/updateQuestionAnswer/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Updating question answer...');
    
    const { assessmentId } = req.params;
    const { sectionName, questionId, questionText, answer, details } = req.body;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    await assessment.updateQuestionAnswer(sectionName, questionId, questionText, answer, details);
    
    res.json({
      success: true,
      message: 'Question answer updated successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to update question answer:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update question answer',
      error: error.message
    });
  }
});

// Complete Assessment Section
router.put('/marefiya/api/manager/completeSection/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Completing assessment section...');
    
    const { assessmentId } = req.params;
    const { sectionName } = req.body;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    await assessment.completeSection(sectionName);
    
    res.json({
      success: true,
      message: 'Section completed successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to complete section:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to complete section',
      error: error.message
    });
  }
});

// Submit Assessment to Manager (NEW)
router.post('/marefiya/api/manager/submitAssessment', async (req, res) => {
  try {
    console.log('DEBUG: Submitting assessment to manager...');
    
    const { assessmentId, action, comments } = req.body;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    await assessment.submitToManager(action, comments);
    
    // Generate and store PDF automatically
    const pdfContent = generateAssessmentPDF(assessment);
    await assessment.addPDF(pdfContent, 'html', 'social_worker');
    
    res.json({
      success: true,
      message: 'Assessment submitted to manager successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to submit assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit assessment',
      error: error.message
    });
  }
});

// Get All Comprehensive Assessments for Manager
router.get('/marefiya/api/manager/getComprehensiveAssessments', async (req, res) => {
  try {
    console.log('DEBUG: Fetching comprehensive assessments...');
    
    const assessments = await ComprehensiveAssessment.find()
      .sort({ createdAt: -1 })
      .populate('adoptiveParentId', 'fatherName motherName email phone');
    
    console.log('DEBUG: Found comprehensive assessments:', assessments.length);
    
    res.json({
      success: true,
      message: 'Comprehensive assessments retrieved successfully',
      data: assessments
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch comprehensive assessments:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch comprehensive assessments',
      error: error.message
    });
  }
});

// Get Single Comprehensive Assessment
router.get('/marefiya/api/manager/getComprehensiveAssessment/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Fetching single comprehensive assessment...');
    
    const { assessmentId } = req.params;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId })
      .populate('adoptiveParentId', 'fatherName motherName email phone');
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Comprehensive assessment retrieved successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch comprehensive assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch comprehensive assessment',
      error: error.message
    });
  }
});

// Manager Decision on Assessment
router.post('/marefiya/api/manager/makeDecision/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Making manager decision...');
    
    const { assessmentId } = req.params;
    const { action, comments, managerId } = req.body;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    await assessment.managerDecisionAction(action, comments, managerId);
    
    // Generate updated PDF with manager decision
    const pdfContent = generateAssessmentPDF(assessment);
    await assessment.addPDF(pdfContent, 'html', 'manager');
    
    res.json({
      success: true,
      message: 'Manager decision recorded successfully',
      data: assessment
    });
    
  } catch (error) {
    console.error('ERROR: Failed to make manager decision:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to make manager decision',
      error: error.message
    });
  }
});

// Get Assessment PDFs
router.get('/marefiya/api/manager/getAssessmentPDFs/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Fetching assessment PDFs...');
    
    const { assessmentId } = req.params;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Assessment PDFs retrieved successfully',
      data: assessment.pdfs
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch assessment PDFs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch assessment PDFs',
      error: error.message
    });
  }
});

// Get Communication Log
router.get('/marefiya/api/manager/getCommunicationLog/:assessmentId', async (req, res) => {
  try {
    console.log('DEBUG: Fetching communication log...');
    
    const { assessmentId } = req.params;
    
    const assessment = await ComprehensiveAssessment.findOne({ assessmentId });
    
    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Communication log retrieved successfully',
      data: assessment.communicationLog
    });
    
  } catch (error) {
    console.error('ERROR: Failed to fetch communication log:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch communication log',
      error: error.message
    });
  }
});

// Helper function to generate assessment PDF
function generateAssessmentPDF(assessment) {
  const pdfContent = `
    <html>
      <head>
        <title>Assessment Report - ${assessment.assessmentId}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
          .section { margin-bottom: 25px; padding: 15px; border: 1px solid #ddd; }
          .subsection { margin-bottom: 15px; }
          .question { font-weight: bold; margin-bottom: 5px; color: #333; }
          .answer { margin-left: 20px; margin-bottom: 10px; padding: 5px; background: #f9f9f9; }
          .yes-answer { color: #28a745; font-weight: bold; }
          .no-answer { color: #dc3545; font-weight: bold; }
          .detail-answer { color: #007bff; font-style: italic; }
          .status { padding: 10px; border-radius: 5px; text-align: center; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Comprehensive Assessment Report</h1>
          <h2>Assessment ID: ${assessment.assessmentId}</h2>
          <h3>Social Worker: ${assessment.staffName}</h3>
          <h3>Date: ${new Date(assessment.createdAt).toLocaleDateString()}</h3>
        </div>
        
        <div class="status">
          <h3>Status: ${assessment.status?.toUpperCase()}</h3>
        </div>
        
        ${assessment.sections.map(section => `
          <div class="section">
            <h3>${section.sectionOrder}. ${section.sectionName}</h3>
            ${section.questions.map(question => `
              <div class="subsection">
                <div class="question">${question.questionText}</div>
                <div class="answer ${question.answer?.toUpperCase() === 'YES' ? 'yes-answer' : 'no-answer'}">
                  ${question.answer?.toUpperCase() || 'NOT ANSWERED'}
                </div>
                ${question.details ? `
                  <div class="detail-answer">Details: ${question.details}</div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        `).join('')}
        
        <div class="section">
          <h2>Social Worker Decision</h2>
          <div class="question">Decision:</div>
          <div class="answer">${assessment.socialWorkerDecision?.action?.toUpperCase() || 'PENDING'}</div>
          <div class="question">Comments:</div>
          <div class="answer">${assessment.socialWorkerDecision?.comments || 'No comments'}</div>
        </div>
        
        <div class="section">
          <h2>Manager Decision</h2>
          <div class="question">Decision:</div>
          <div class="answer">${assessment.managerDecision?.action?.toUpperCase() || 'PENDING'}</div>
          <div class="question">Comments:</div>
          <div class="answer">${assessment.managerDecision?.comments || 'No comments'}</div>
        </div>
      </body>
    </html>
  `;
  
  return pdfContent;
}

module.exports = router;
