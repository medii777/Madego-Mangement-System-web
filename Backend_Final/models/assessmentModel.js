import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema({
  staffId: {
    type: String,
    required: true,
    ref: 'Staff'
  },
  staffName: {
    type: String,
    required: true
  },
  adoptiveParentId: {
    type: String,
    required: true,
    ref: 'AdoptiveParent'
  },
  assessmentType: {
    type: String,
    required: true,
    enum: [
      'Medical_Issues',
      'Mental_Health_Information',
      'Psychological_wellbeing',
      'Family_Related_Information',
      'Employment_Status',
      'Financial_Information',
      'Legal_Information',
      'Comprehensive_Assessment'
    ]
  },
  responses: {
    selectedOptions: {
      type: Object,
      default: {}
    },
    details: {
      type: Object,
      default: {}
    }
  },
  // New fields for approval workflow - flexible structure to match frontend
  assessmentData: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  action: {
    type: String,
    enum: ['approve', 'deny'],
    required: false
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'completed', 'approved', 'denied', 'manager_approved', 'manager_denied'],
    default: 'completed'
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: {
    type: Date
  },
  reviewedBy: {
    type: String
  },
  managerNotes: {
    type: String
  },
  managerDecision: {
    type: String
  },
  managerComments: {
    type: String
  },
  managerId: {
    type: String
  },
  acceptedAt: {
    type: Date
  },
  declinedAt: {
    type: Date
  },
  appointment: {
    date: String,
    time: String,
    notes: String,
    scheduledWith: String
  },
  socialWorkerHomeVisit: {
    appointmentId: String,
    appointmentDate: String,
    appointmentTitle: String,
    appointmentDescription: String,
    staffId: String,
  },
  caseInfo: {
    fatherName: String,
    motherName: String,
    email: String,
    phone: String
  },
  notificationSent: {
    type: Boolean,
    default: false
  },
  assessmentDate: {
    type: Date,
    default: Date.now
  },
  socialWorkerRecommendation: {
    type: String,
    default: ''
  },
  additionalNotes: {
    type: String,
    default: ''
  },
  pdfContent: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
assessmentSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Index for efficient queries
assessmentSchema.index({ adoptiveParentId: 1, submittedAt: -1 });
assessmentSchema.index({ status: 1, submittedAt: -1 });
assessmentSchema.index({ staffId: 1, submittedAt: -1 });

export default mongoose.model('Assessment', assessmentSchema);
