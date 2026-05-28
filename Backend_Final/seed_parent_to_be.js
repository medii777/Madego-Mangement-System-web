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
});

const ParentToBe = mongoose.models.parentToBe || mongoose.model('parentToBe', parentToBeSchema);

async function seed() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    const count = await ParentToBe.countDocuments();
    if (count === 0) {
      await ParentToBe.create({
        parentToBeId: 'PTB-123456789',
        itStaffName: 'Test IT Staff',
        parentName: 'John Doe',
        email: 'johndoe@example.com',
        phone: '123-456-7890',
        address: '123 Main St',
        nationality: 'ETH',
        maritalStatus: 'Married',
        occupation: 'Engineer',
        income: '5000',
        numberOfChildren: 0,
        preferredChildAgeRange: { min: 0, max: 5 },
        preferredChildGender: 'Any',
        specialNeeds: false,
        notes: 'This is a seeded test record.',
        documents: [],
        status: 'submitted'
      });
      console.log('Successfully seeded a test Parent-to-Be record!');
    } else {
      console.log('Record already exists.');
    }
  } catch (err) {
    console.error('Error seeding data:', err);
  } finally {
    mongoose.connection.close();
  }
}

seed();
