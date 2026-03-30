import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['System Administrator', 'Social Worker', 'Orphanage Manager/Director', 'Parent'],
    required: true,
  },
  staffId: {
    type: String, // optional, for staff
  },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
