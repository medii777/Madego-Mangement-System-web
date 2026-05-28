import mongoose from 'mongoose';

const adoptiveParentSchema = new mongoose.Schema(
  {
    sourceParentToBeId: {
      type: String,
      unique: true,
      sparse: true,
    },
    sourceApplicationId: {
      type: String,
    },
    adoptiveParentId: {
      type: String,
      required: true,
      unique: true,
    },
    f_firstName: {
      type: String,
    },
    f_middleName: {
      type: String,
    },
    f_lastName: {
      type: String,
    },
    f_email: {
      type: String,
    },
    f_phoneNumber: {
      type: Number,
    },
    f_occupation: {
      type: String,
    },
    m_firstName: {
      type: String,
    },
    m_middleName: {
      type: String,
    },
    m_lastName: {
      type: String,
    },
    m_email: {
      type: String,
    },
    m_phoneNumber: {
      type: Number,
    },
    m_occupation: {
      type: String,
    },
    address: {
      type: String,
    },
    status: {
      type: String,
      default: 'Pending',
    },
    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const AdoptiveParent = mongoose.model('AdoptiveParent', adoptiveParentSchema);

export default AdoptiveParent;
