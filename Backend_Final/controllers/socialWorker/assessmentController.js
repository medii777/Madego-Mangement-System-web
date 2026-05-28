import Assessment from '../../models/assessmentModel.js';
import Staff from '../../models/staffModel.js';
import Notification from '../../models/notificationModel.js';

// Helper function to get all managers
const getManagers = async () => {
  return await Staff.find({ 
    role: { $in: ['Orphanage Manager/Director', 'System Administrator'] }
  }).select('_id staffId firstName lastName email role');
};

// Helper function to create notifications for all managers
const notifyManagers = async (assessmentData, socialWorkerId) => {
  try {
    const managers = await getManagers();
    
    for (const manager of managers) {
      const notification = new Notification({
        recipientId: manager._id.toString(),
        recipientRole: manager.role,
        senderId: socialWorkerId,
        type: 'assessment_submitted',
        title: `New Assessment Submitted: ${assessmentData.assessmentType}`,
        message: `A new ${assessmentData.assessmentType} assessment has been submitted by social worker. Please review the assessment details.`,
        relatedData: {
          assessmentId: assessmentData._id,
          assessmentType: assessmentData.assessmentType,
          adoptiveParentId: assessmentData.adoptiveParentId,
          staffId: assessmentData.staffId,
          assessmentDate: assessmentData.assessmentDate
        },
        priority: 'medium'
      });
      
      await notification.save();
      console.log(`Notification sent to ${manager.role}: ${manager.firstName} ${manager.lastName}`);
    }
  } catch (error) {
    console.error('Error sending notifications to managers:', error);
  }
};

// Create a new assessment
const createAssessment = async (req, res) => {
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
      pdfContent,
      completionProgress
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

    // At minimum we need a staff and parent identifier.
    if (!staffId || !adoptiveParentId) {
      console.log('VALIDATION FAILED - Missing core identifiers:');
      console.log('- staffId missing:', !staffId);
      console.log('- adoptiveParentId missing:', !adoptiveParentId);
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: staffId and adoptiveParentId'
      });
    }

    const safeStatus = status || 'in_progress';
    const safeAssessmentType = assessmentType || 'Comprehensive_Assessment';
    const safeStaffName = staffName || 'Social Worker';
    const safeResponses = responses || assessmentData || {};

    // Check if assessment already exists and is completed for this parent
    const existingCompletedAssessment = await Assessment.findOne({
      adoptiveParentId: adoptiveParentId,
      assessmentType: 'Comprehensive_Assessment',
      status: { $in: ['completed', 'approved', 'denied', 'manager_approved', 'manager_denied'] }
    });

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

    // Check if there's an existing in-progress assessment for this staff member and parent
    const existingInProgressAssessment = await Assessment.findOne({
      adoptiveParentId: adoptiveParentId,
      staffId: staffId,
      assessmentType: 'Comprehensive_Assessment',
      status: { $in: ['in_progress', 'pending'] }
    });

    if (existingInProgressAssessment) {
      console.log('IN-PROGRESS ASSESSMENT EXISTS - UPDATING');
      // Update existing assessment
      existingInProgressAssessment.responses = safeResponses;
      existingInProgressAssessment.assessmentData = assessmentData || {};
      existingInProgressAssessment.mentalHealthInfo = assessmentData?.['Mental Health Information'] || {};
      existingInProgressAssessment.psychologicalInfo = assessmentData?.['Psychological wellbeing'] || {};
      existingInProgressAssessment.familyInfo = assessmentData?.['Family Related Information'] || {};
      existingInProgressAssessment.medicalInfo = assessmentData?.['Medical Issues'] || {};
      existingInProgressAssessment.financialInfo = assessmentData?.['Financial Information'] || {};
      existingInProgressAssessment.legalInfo = assessmentData?.['Legal Information'] || {};
      existingInProgressAssessment.employmentInfo = assessmentData?.['Employment Status'] || {};
      existingInProgressAssessment.status = safeStatus;
      existingInProgressAssessment.action = action || existingInProgressAssessment.action;
      existingInProgressAssessment.pdfContent = pdfContent || existingInProgressAssessment.pdfContent;
      existingInProgressAssessment.socialWorkerRecommendation = socialWorkerRecommendation || existingInProgressAssessment.socialWorkerRecommendation;
      existingInProgressAssessment.additionalNotes = additionalNotes || existingInProgressAssessment.additionalNotes;
      existingInProgressAssessment.assessmentDate = assessmentDate || new Date();
      existingInProgressAssessment.updatedAt = new Date();
      
      // Use completionProgress from frontend if provided, otherwise calculate
      if (completionProgress) {
        existingInProgressAssessment.completionProgress = completionProgress;
      } else {
        existingInProgressAssessment.completionProgress = {
          sectionsCompleted: assessmentData ? Object.keys(assessmentData).filter(key => 
            assessmentData[key] && 
            assessmentData[key].completed === true
          ).length : 0,
          totalSections: 7,
          percentage: assessmentData ? Math.round((Object.keys(assessmentData).filter(key => 
            assessmentData[key] && 
            assessmentData[key].completed === true
          ).length / 7) * 100) : 0
        };
      }

      const updatedAssessment = await existingInProgressAssessment.save();
      console.log('DEBUG: Assessment updated successfully!');
      console.log('DEBUG: Updated assessment ID:', updatedAssessment._id);
      
      return res.status(200).json({
        status: 'success',
        message: 'Assessment progress updated successfully',
        data: {
          assessment: updatedAssessment
        }
      });
    } else {
      // Create new assessment with complete data
      const newAssessment = new Assessment({
        staffId,
        staffName: safeStaffName,
        adoptiveParentId,
        assessmentType: safeAssessmentType,
        responses: safeResponses,
        assessmentData: assessmentData || {}, // Save detailed assessment data
        socialWorkerRecommendation: socialWorkerRecommendation || '',
        additionalNotes: additionalNotes || '',
        action: action || 'approve',
        pdfContent: pdfContent || '', // Save PDF content in database
        assessmentDate: assessmentDate || new Date(),
        status: safeStatus,
        submittedAt: new Date(),
        completionProgress: completionProgress || {
          sectionsCompleted: 0,
          totalSections: 7,
          percentage: 0
        }
      });

      const savedAssessment = await newAssessment.save();
      console.log('DEBUG: Assessment saved successfully!');
      console.log('DEBUG: Saved assessment ID:', savedAssessment._id);
      
      return res.status(200).json({
        status: 'success',
        message: 'Assessment submitted successfully',
        data: {
          assessment: savedAssessment
        }
      });
    }
  } catch (error) {
    console.error('Error creating assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get assessments by adoptive parent
const getAssessmentsByAdoptiveParent = async (req, res) => {
  try {
    const { adoptiveParentId } = req.params;

    if (!adoptiveParentId) {
      return res.status(400).json({
        status: 'error',
        message: 'adoptiveParentId is required'
      });
    }

    // Do NOT populate staffId — it is stored as a plain string, not an ObjectId ref
    const assessments = await Assessment.find({ adoptiveParentId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: {
        assessments: assessments
      }
    });

  } catch (error) {
    console.error('Error fetching assessments:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch assessments',
      error: error.message
    });
  }
};

// Get assessments by staff
const getAssessmentsByStaff = async (req, res) => {
  try {
    const { staffId } = req.params;

    if (!staffId) {
      return res.status(400).json({
        status: 'error',
        message: 'staffId is required'
      });
    }

    const assessments = await Assessment.find({ staffId })
      .populate('adoptiveParentId', 'fosterFather fosterMother email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      data: {
        assessments: assessments
      }
    });

  } catch (error) {
    console.error('Error fetching assessments:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch assessments',
      error: error.message
    });
  }
};

// Update assessment
const updateAssessment = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedAssessment = await Assessment.findByIdAndUpdate(
      id,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedAssessment) {
      return res.status(404).json({
        status: 'error',
        message: 'Assessment not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Assessment updated successfully',
      data: {
        assessment: updatedAssessment
      }
    });

  } catch (error) {
    console.error('Error updating assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update assessment',
      error: error.message
    });
  }
};

// Delete assessment
const deleteAssessment = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAssessment = await Assessment.findByIdAndDelete(id);

    if (!deletedAssessment) {
      return res.status(404).json({
        status: 'error',
        message: 'Assessment not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Assessment deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting assessment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete assessment',
      error: error.message
    });
  }
};

// Submit assessment with approve/deny action
const submitAssessment = async (req, res) => {
  try {
    console.log('Submitting assessment:', req.body);

    const {
      adoptiveParentId,
      staffId,
      staffName,
      assessmentData,
      action,
      status,
      submittedAt,
      caseInfo,
      pdfContent,
      socialWorkerRecommendation,
      additionalNotes,
      completionProgress
    } = req.body;

    const safeStatus = status || (action === 'approve' ? 'approved' : (action === 'deny' ? 'denied' : 'in_progress'));
    const safeStaffName = staffName || 'Social Worker';

    // Validate required fields
    if (!adoptiveParentId || !staffId || !action) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: adoptiveParentId, staffId, and action are required'
      });
    }

    // Try to find existing in-progress assessment for this staff/parent combination
    const existingAssessment = await Assessment.findOne({
      adoptiveParentId,
      staffId,
      assessmentType: 'Comprehensive_Assessment'
    });

    if (existingAssessment) {
      console.log('Existing assessment found for submitAssessment:', existingAssessment._id);

      existingAssessment.staffName = safeStaffName;
      existingAssessment.assessmentData = assessmentData || existingAssessment.assessmentData || {};
      existingAssessment.action = action;
      existingAssessment.status = safeStatus;
      existingAssessment.submittedAt = submittedAt ? new Date(submittedAt) : existingAssessment.submittedAt || new Date();
      existingAssessment.caseInfo = caseInfo || existingAssessment.caseInfo || {};
      existingAssessment.completionProgress = completionProgress || existingAssessment.completionProgress || {};
      existingAssessment.pdfContent = pdfContent || existingAssessment.pdfContent || '';
      existingAssessment.socialWorkerRecommendation = socialWorkerRecommendation || existingAssessment.socialWorkerRecommendation || 'Assessment completed successfully';
      existingAssessment.additionalNotes = additionalNotes || existingAssessment.additionalNotes || 'Submitted via online assessment system';
      existingAssessment.notificationSent = existingAssessment.notificationSent || false;
      existingAssessment.updatedAt = new Date();

      const updatedAssessment = await existingAssessment.save();
      console.log('Existing assessment updated successfully:', updatedAssessment._id);

      await notifyManagers(updatedAssessment.toObject(), staffId);

      return res.status(200).json({
        success: true,
        message: `Assessment ${action}d successfully with PDF and sent to manager for review`,
        data: {
          assessmentId: updatedAssessment._id,
          status: updatedAssessment.status,
          submittedAt: updatedAssessment.submittedAt,
          pdfIncluded: !!updatedAssessment.pdfContent
        }
      });
    }

    // Create new assessment record with PDF content
    const newAssessment = new Assessment({
      adoptiveParentId,
      staffId,
      staffName: safeStaffName,
      assessmentData: assessmentData || {},
      action,
      status: safeStatus,
      submittedAt: submittedAt ? new Date(submittedAt) : new Date(),
      caseInfo: caseInfo || {},
      assessmentType: 'Comprehensive_Assessment', // Default assessment type
      notificationSent: false,
      // Add PDF content if provided
      pdfContent: pdfContent || '',
      // Additional fields
      socialWorkerRecommendation: socialWorkerRecommendation || 'Assessment completed successfully',
      additionalNotes: additionalNotes || 'Submitted via online assessment system'
    });

    // Save the assessment
    const savedAssessment = await newAssessment.save();

    console.log('Assessment saved successfully:', savedAssessment);

    // Send notifications to all managers
    await notifyManagers(savedAssessment.toObject(), staffId);

    res.status(201).json({
      success: true,
      message: `Assessment ${action}d successfully with PDF and sent to manager for review`,
      data: {
        assessmentId: savedAssessment._id,
        status: savedAssessment.status,
        submittedAt: savedAssessment.submittedAt,
        pdfIncluded: !!pdfContent
      }
    });

  } catch (error) {
    console.error('Error submitting assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while submitting assessment',
      error: error.message
    });
  }
};

// Get assessments for manager review
const getAssessmentsForReview = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    // Build query
    const query = {};
    if (status) {
      query.status = status;
    } else {
      // Default to pending assessments that need manager review
      query.status = { $in: ['approved', 'denied'] };
    }

    const skip = (page - 1) * limit;

    // Get assessments with pagination
    const assessments = await Assessment.find(query)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('adoptiveParentId', 'fosterFather fosterMother email fatherPhoneNumber motherPhoneNumber');

    // Get total count for pagination
    const total = await Assessment.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        assessments,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalAssessments: total,
          hasNext: page * limit < total,
          hasPrev: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Error fetching assessments for review:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while fetching assessments',
      error: error.message
    });
  }
};

// Manager action on assessment (final approval/deny)
const managerActionOnAssessment = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const { action, managerNotes, reviewedBy } = req.body;

    if (!assessmentId || !action || !reviewedBy) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: assessmentId, action, and reviewedBy are required'
      });
    }

    if (!['manager_approve', 'manager_deny'].includes(action)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid action. Must be manager_approve or manager_deny'
      });
    }

    // Update assessment with manager action
    const updatedAssessment = await Assessment.findByIdAndUpdate(
      assessmentId,
      {
        status: action === 'manager_approve' ? 'manager_approved' : 'manager_denied',
        reviewedAt: new Date(),
        reviewedBy: reviewedBy,
        managerNotes: managerNotes || '',
        notificationSent: true // Mark as processed
      },
      { new: true, runValidators: true }
    ).populate('adoptiveParentId', 'fosterFather fosterMother email');

    if (!updatedAssessment) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    console.log('Assessment updated by manager:', updatedAssessment);

    res.status(200).json({
      success: true,
      message: `Assessment ${action === 'manager_approve' ? 'approved' : 'denied'} by manager successfully`,
      data: updatedAssessment
    });

  } catch (error) {
    console.error('Error in manager action on assessment:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error while processing manager action',
      error: error.message
    });
  }
};

export {
  createAssessment,
  submitAssessment,
  getAssessmentsForReview,
  managerActionOnAssessment,
  getAssessmentsByAdoptiveParent,
  getAssessmentsByStaff,
  updateAssessment,
  deleteAssessment
};
