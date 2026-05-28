// COMPREHENSIVE ASSESSMENT DATABASE SCHEMA
// This schema properly stores detailed assessment data with questions and answers

const mongoose = require('mongoose');

// Question-Answer Schema for individual questions
const questionAnswerSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: true,
    description: 'Unique identifier for each question'
  },
  questionText: {
    type: String,
    required: true,
    description: 'The actual question text'
  },
  answer: {
    type: String,
    required: true,
    description: 'The user answer (YES/NO/Other)'
  },
  details: {
    type: String,
    default: '',
    description: 'Additional details or explanations (like "jkij")'
  },
  answeredAt: {
    type: Date,
    default: Date.now,
    description: 'When this question was answered'
  }
});

// Assessment Section Schema for each of the 7 sections
const assessmentSectionSchema = new mongoose.Schema({
  sectionName: {
    type: String,
    required: true,
    enum: [
      'Mental Health Information',
      'Psychological wellbeing',
      'Family Related Information',
      'Employment Status',
      'Financial Information',
      'Legal Information',
      'Medical Issues'
    ]
  },
  sectionOrder: {
    type: Number,
    required: true,
    description: 'Order of sections (1-7)'
  },
  questions: [questionAnswerSchema],
  completed: {
    type: Boolean,
    default: false,
    description: 'Whether this section was completed'
  },
  completedAt: {
    type: Date,
    description: 'When this section was completed'
  },
  score: {
    type: Number,
    default: 0,
    description: 'Section completion score'
  }
});

// PDF Storage Schema
const pdfSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true,
    description: 'PDF filename'
  },
  content: {
    type: String,
    required: true,
    description: 'PDF content as base64 or text'
  },
  format: {
    type: String,
    enum: ['base64', 'text', 'html'],
    default: 'html',
    description: 'Format of PDF content'
  },
  size: {
    type: Number,
    description: 'Size of PDF content in bytes'
  },
  generatedAt: {
    type: Date,
    default: Date.now,
    description: 'When PDF was generated'
  },
  generatedBy: {
    type: String,
    required: true,
    description: 'Who generated the PDF (social worker/manager)'
  }
});

// Main Assessment Schema
const comprehensiveAssessmentSchema = new mongoose.Schema({
  // Basic Assessment Information
  assessmentId: {
    type: String,
    required: true,
    unique: true,
    description: 'Unique assessment identifier'
  },
  adoptiveParentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AdoptiveParent',
    required: true,
    description: 'Reference to the adoptive parent'
  },
  
  // Staff Information
  staffId: {
    type: String,
    required: true,
    description: 'Social worker ID'
  },
  staffName: {
    type: String,
    required: true,
    description: 'Social worker name'
  },
  
  // Assessment Type and Status
  assessmentType: {
    type: String,
    required: true,
    enum: ['Comprehensive_Assessment', 'Initial_Assessment', 'Follow_Up_Assessment'],
    default: 'Comprehensive_Assessment'
  },
  status: {
    type: String,
    required: true,
    enum: ['in_progress', 'completed', 'submitted', 'approved', 'denied', 'manager_review', 'it_review'],
    default: 'in_progress'
  },
  
  // Detailed Assessment Data (NEW APPROACH)
  sections: [assessmentSectionSchema],
  
  // Completion Progress Tracking
  completionProgress: {
    totalSections: {
      type: Number,
      default: 7,
      description: 'Total number of sections'
    },
    completedSections: {
      type: Number,
      default: 0,
      description: 'Number of completed sections'
    },
    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
      description: 'Completion percentage'
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
      description: 'When progress was last updated'
    }
  },
  
  // PDF Storage (NEW APPROACH)
  pdfs: [pdfSchema],
  
  // Social Worker Decisions
  socialWorkerDecision: {
    action: {
      type: String,
      enum: ['approve', 'deny', 'pending'],
      default: 'pending'
    },
    decisionAt: {
      type: Date,
      description: 'When social worker made decision'
    },
    comments: {
      type: String,
      default: '',
      description: 'Social worker comments'
    }
  },
  
  // Manager Decisions
  managerDecision: {
    action: {
      type: String,
      enum: ['approve', 'deny', 'pending'],
      default: 'pending'
    },
    decisionAt: {
      type: Date,
      description: 'When manager made decision'
    },
    comments: {
      type: String,
      default: '',
      description: 'Manager comments'
    },
    managerId: {
      type: String,
      description: 'Manager who made decision'
    }
  },
  
  // IT Department Decisions
  itDecision: {
    action: {
      type: String,
      enum: ['approved', 'rejected', 'pending'],
      default: 'pending'
    },
    decisionAt: {
      type: Date,
      description: 'When IT made decision'
    },
    comments: {
      type: String,
      default: '',
      description: 'IT department comments'
    },
    processedBy: {
      type: String,
      description: 'IT staff who processed'
    }
  },
  
  // Communication Log
  communicationLog: [{
    from: {
      type: String,
      required: true,
      enum: ['social_worker', 'manager', 'it_department', 'system']
    },
    to: {
      type: String,
      required: true,
      enum: ['social_worker', 'manager', 'it_department', 'system']
    },
    message: {
      type: String,
      required: true
    },
    sentAt: {
      type: Date,
      default: Date.now
    },
    type: {
      type: String,
      enum: ['submission', 'decision', 'pdf_sent', 'notification', 'system'],
      default: 'notification'
    }
  }],
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    description: 'When assessment was created'
  },
  updatedAt: {
    type: Date,
    default: Date.now,
    description: 'When assessment was last updated'
  },
  submittedAt: {
    type: Date,
    description: 'When assessment was submitted to manager'
  },
  completedAt: {
    type: Date,
    description: 'When assessment was fully completed'
  }
}, {
  timestamps: true,
  collection: 'comprehensiveAssessments'
});

// Indexes for better performance
comprehensiveAssessmentSchema.index({ assessmentId: 1 });
comprehensiveAssessmentSchema.index({ adoptiveParentId: 1 });
comprehensiveAssessmentSchema.index({ staffId: 1 });
comprehensiveAssessmentSchema.index({ status: 1 });
comprehensiveAssessmentSchema.index({ createdAt: -1 });

// Pre-save middleware to update completion progress
comprehensiveAssessmentSchema.pre('save', function(next) {
  if (this.isModified('sections')) {
    this.completionProgress.completedSections = this.sections.filter(section => section.completed).length;
    this.completionProgress.percentage = Math.round((this.completionProgress.completedSections / this.completionProgress.totalSections) * 100);
    this.completionProgress.lastUpdated = new Date();
    
    // Update overall status based on completion
    if (this.completionProgress.percentage === 100) {
      this.status = 'completed';
    }
  }
  
  this.updatedAt = new Date();
  next();
});

// Static methods for common operations
comprehensiveAssessmentSchema.statics = {
  // Find assessments by status
  findByStatus: function(status) {
    return this.find({ status: status }).sort({ createdAt: -1 });
  },
  
  // Find assessments by staff
  findByStaff: function(staffId) {
    return this.find({ staffId: staffId }).sort({ createdAt: -1 });
  },
  
  // Get assessment statistics
  getStats: function() {
    return this.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
  }
};

// Instance methods
comprehensiveAssessmentSchema.methods = {
  // Add or update question answer
  updateQuestionAnswer: function(sectionName, questionId, questionText, answer, details = '') {
    const section = this.sections.find(s => s.sectionName === sectionName);
    if (section) {
      const existingQuestion = section.questions.find(q => q.questionId === questionId);
      if (existingQuestion) {
        existingQuestion.answer = answer;
        existingQuestion.details = details;
        existingQuestion.answeredAt = new Date();
      } else {
        section.questions.push({
          questionId,
          questionText,
          answer,
          details,
          answeredAt: new Date()
        });
      }
    }
    return this.save();
  },
  
  // Mark section as completed
  completeSection: function(sectionName) {
    const section = this.sections.find(s => s.sectionName === sectionName);
    if (section) {
      section.completed = true;
      section.completedAt = new Date();
      section.score = section.questions.length > 0 ? 100 : 0;
    }
    return this.save();
  },
  
  // Add PDF to assessment
  addPDF: function(pdfContent, format = 'html', generatedBy = 'system') {
    const filename = `assessment_${this.assessmentId}_${Date.now()}.${format === 'base64' ? 'pdf' : 'txt'}`;
    
    this.pdfs.push({
      filename,
      content: pdfContent,
      format,
      size: pdfContent.length,
      generatedBy,
      generatedAt: new Date()
    });
    
    return this.save();
  },
  
  // Add communication log entry
  addCommunicationLog: function(from, to, message, type = 'notification') {
    this.communicationLog.push({
      from,
      to,
      message,
      sentAt: new Date(),
      type
    });
    
    return this.save();
  },
  
  // Submit assessment to manager
  submitToManager: function(action, comments = '') {
    this.status = 'submitted';
    this.submittedAt = new Date();
    this.socialWorkerDecision = {
      action,
      decisionAt: new Date(),
      comments
    };
    
    // Add to communication log
    this.addCommunicationLog('social_worker', 'manager', `Assessment ${action}d by ${this.staffName}`, 'submission');
    
    return this.save();
  },
  
  // Manager decision
  managerDecisionAction: function(action, comments, managerId) {
    this.status = 'manager_review';
    this.managerDecision = {
      action,
      decisionAt: new Date(),
      comments,
      managerId
    };
    
    // Add to communication log
    this.addCommunicationLog('manager', 'it_department', `Assessment ${action}d by manager`, 'decision');
    
    return this.save();
  }
};

const ComprehensiveAssessment = mongoose.model('ComprehensiveAssessment', comprehensiveAssessmentSchema);

module.exports = {
  ComprehensiveAssessment,
  questionAnswerSchema,
  assessmentSectionSchema,
  pdfSchema
};
