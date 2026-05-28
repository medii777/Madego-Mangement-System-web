import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
  filename: String,
  mimeType: String,
  contentBase64: String,
  uploadedAt: { type: Date, default: Date.now }
});

const parentToBeSchema = new mongoose.Schema(
  {
    parentToBeId: { type: String, required: true, unique: true },
    applicationId: { type: String },
    parentId: { type: String },
    createdByStaffId: { type: String },
    createdByStaffName: { type: String },
    parentName: String,
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    nationality: String,
    maritalStatus: String,
    occupation: String,
    income: String,
    numberOfChildren: { type: Number, default: 0 },
    sentToManager: { type: Boolean, default: false },
    details: mongoose.Schema.Types.Mixed,
    files: [fileSchema],
    status: { type: String, default: 'submitted' },
    syncedToConvex: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const ParentToBe = mongoose.model('ParentToBe', parentToBeSchema);

export default ParentToBe;
