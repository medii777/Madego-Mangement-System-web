import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

function generateRandomNumber() {
  return Math.floor(1000 + Math.random() * 9000);
}

function generateStaffId(role) {
  let prefix;
  switch (role) {
    case 'Orphanage Manager/Director':
      prefix = 'OM';
      break;
    case 'Social Worker':
      prefix = 'SW';
      break;
    case 'System Administrator':
      prefix = 'SA';
      break;
    default:
      prefix = 'UNK'; // Unknown role prefix
  }

  return prefix + generateRandomNumber();
}

const staffSchema = new mongoose.Schema(
  {
    // Personal Information
    staffId: {
      type: String,
      default: function () {
        return generateStaffId(this.role);
      },
      unique: true,
    },
    firstName: {
      type: String,
    },
    middleName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    dateOfBirth: {
      type: Date,
    },
    gender: {
      type: String,
    },
    phoneNumber: {
      type: Number,
    },
    email: {
      type: String,
    },
    address: {
      type: String,
    },
    country: {
      type: String,
    },
    kebeleDocument: {
      type: String,
    },
    role: {
      type: String,
      enum: [
        'Orphanage Manager/Director',
        'Social Worker',
        'System Administrator',
      ],
    },
    emergancyPersonFirstName: {
      type: String,
    },
    emergancyPersonLastName: {
      type: String,
    },
    emergancyPersonPhone: {
      type: String,
    },
    emergancyPersonAddress: {
      type: String,
    },
    current_case: {
      type: Number,
      default: function() {
        return this.role === 'Social Worker' ? 0 : undefined;
      }
    },
    adminPassword: {
      type: String,
      select: false
    },
    workerPassword: {
      type: String,
      select: false
    },
    managerPassword: {
      type: String,
      select: false
    },
    },
  {
    timestamps: true,
  }
);
staffSchema.methods.comparePasswordInDb = async function (pswd) {
    try {
      console.log('\n=== PASSWORD COMPARISON STARTED ===');
      console.log('User role:', this.role);
      console.log('Provided password length:', pswd ? pswd.length : 0);
      
      let passwordField;
      let passwordFieldName;
      
      // First, check if we have a direct password match (for backward compatibility)
      if (this.password) {
        console.log('⚠️ Using direct password field (legacy)');
        const isMatch = await bcrypt.compare(pswd, this.password);
        console.log('Legacy password comparison result:', isMatch);
        return isMatch;
      }
  
      // Then check role-based password fields
      switch (this.role) {
        case 'Social Worker':
          passwordField = this.workerPassword;
          passwordFieldName = 'workerPassword';
          break;
        case 'Orphanage Manager/Director':
          passwordField = this.managerPassword;
          passwordFieldName = 'managerPassword';
          break;
        case 'System Administrator':
          passwordField = this.adminPassword;
          passwordFieldName = 'adminPassword';
          break;
        default:
          console.log('❌ Invalid role:', this.role);
          throw new Error('Invalid role');
      }
      
      console.log(`Using password field: ${passwordFieldName} (${passwordField ? 'exists' : 'missing'})`);
      
      if (!passwordField) {
        console.log(`❌ No ${passwordFieldName} found for role:`, this.role);
        console.log('Available fields:', Object.keys(this.toObject()));
        return false;
      }
  
      console.log('Stored password (hashed):', passwordField);
      console.log('Starts with $2b$:', passwordField.startsWith('$2b$'));
      
      // Check if password is already hashed
      if (!passwordField.startsWith('$2b$')) {
        console.log('⚠️ Password is not hashed!');
        // If password is not hashed, do a direct comparison
        const isMatch = passwordField === pswd;
        console.log('Direct comparison result:', isMatch);
        return isMatch;
      }
      
      console.log('Using bcrypt.compare() to verify password...');
      const isMatch = await bcrypt.compare(pswd, passwordField);
      console.log('bcrypt.compare() result:', isMatch);
      
      if (!isMatch) {
        console.log('❌ Password does not match hash');
      }
      
      console.log('=== PASSWORD COMPARISON COMPLETE ===\n');
      return isMatch;
    } catch (error) {
      console.error('Error in comparePasswordInDb:', error);
      return false;
    }
  };
  
  staffSchema.pre('save', async function (next) {
    try {
      console.log('Pre-save hook triggered');
      console.log('Document being saved:', {
        role: this.role,
        adminPassword: this.adminPassword ? '***' : 'undefined',
        workerPassword: this.workerPassword ? '***' : 'undefined',
        managerPassword: this.managerPassword ? '***' : 'undefined',
        isNew: this.isNew,
        isModified: this.isModified()
      });
      
      // Only hash passwords if they're not already hashed (to avoid double-hashing)
      // For System Administrator
      if (this.role === 'System Administrator' && this.adminPassword && !this.adminPassword.startsWith('$2b$')) {
        console.log('Hashing admin password');
        const hashedPassword = await bcrypt.hash(this.adminPassword, 12);
        this.adminPassword = hashedPassword;
        console.log('Password hashed successfully');
      }
      // For Social Worker
      else if (this.role === 'Social Worker' && this.workerPassword && !this.workerPassword.startsWith('$2b$')) {
        console.log('Hashing worker password');
        this.workerPassword = await bcrypt.hash(this.workerPassword, 12);
        console.log('Worker password hashed successfully');
      }
      // For Orphanage Manager/Director
      else if (this.role === 'Orphanage Manager/Director' && this.managerPassword && !this.managerPassword.startsWith('$2b$')) {
        console.log('Hashing manager password');
        this.managerPassword = await bcrypt.hash(this.managerPassword, 12);
        console.log('Manager password hashed successfully');
      }

      // Check for duplicate email
      const existingStaff = await this.constructor.findOne({ email: this.email });
      if (existingStaff && (!this._id || existingStaff._id.toString() !== this._id.toString())) {
        const err = new Error('Email already exists');
        return next(err);
      }

      next();
    } catch (error) {
      next(error);
    }
  });




const staff = mongoose.model('staff', staffSchema);

export default staff;

