import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  recipientId: {
    type: String,
    required: true,
    ref: 'Staff'
  },
  recipientRole: {
    type: String,
    required: true,
    enum: ['Orphanage Manager/Director', 'System Administrator']
  },
  senderId: {
    type: String,
    required: true,
    ref: 'Staff'
  },
  senderRole: {
    type: String,
    required: true,
    enum: ['Social Worker']
  },
  type: {
    type: String,
    required: true,
    enum: ['assessment_submitted', 'case_update', 'approval_request']
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  relatedData: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  isRead: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

notificationSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

export default mongoose.model('Notification', notificationSchema);
