import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/marefiya';

const parentToBeSchema = new mongoose.Schema({
  parentToBeId: { type: String, required: true, unique: true },
  convexId: { type: String },
  itStaffId: { type: String },
  itStaffName: { type: String },
  parentName: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  address: { type: String },
  nationality: { type: String },
  maritalStatus: { type: String },
  occupation: { type: String },
  income: { type: String },
  numberOfChildren: { type: Number },
  residence: { type: String },
  preferredChildAgeRange: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
  },
  preferredChildGender: { type: String },
  specialNeeds: { type: Boolean, default: false },
  notes: { type: String },
  documents: [{
    fileName: String,
    fileType: String,
    fileUrl: String,
    description: String,
  }],
  status: { type: String, default: 'submitted' },
  submittedAt: { type: Number, default: () => Date.now() },
  updatedAt: { type: Number, default: () => Date.now() },
  sentToManager: { type: Boolean, default: false },
  syncedToConvex: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const ParentToBe = mongoose.models.parentToBe || mongoose.model('parentToBe', parentToBeSchema);

async function fixSentToManager() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    // Find all records without sentToManager or with sentToManager: false
    const records = await ParentToBe.find({ 
      $or: [
        { sentToManager: { $exists: false } },
        { sentToManager: false }
      ]
    });
    
    console.log(`Found ${records.length} records to update`);
    
    if (records.length === 0) {
      console.log('No records need updating');
      return;
    }
    
    // Update all records to have sentToManager: true
    const result = await ParentToBe.updateMany(
      { 
        $or: [
          { sentToManager: { $exists: false } },
          { sentToManager: false }
        ]
      },
      { sentToManager: true }
    );
    
    console.log(`Updated ${result.modifiedCount} records to have sentToManager: true`);
    
    // Verify the update
    const updatedRecords = await ParentToBe.find({ sentToManager: true });
    console.log(`Total records with sentToManager: true: ${updatedRecords.length}`);
    
  } catch (err) {
    console.error('Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

fixSentToManager();
