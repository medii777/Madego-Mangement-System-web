import mongoose from 'mongoose';

const adoptiveParentCaseLogSchema = new mongoose.Schema({
  parentCaseLogId: {
    type: String,
  },
  caseId: {
    type: String,
  },
  pCaseLogDoc: {
    type: String,
  },
  pFileName: {
    type: String,
  },
  pDate: {
    type: String,
    default: new Date().toISOString().slice(0, 10),
  },
  pStatus: {
    type: String,
  },
});

adoptiveParentCaseLogSchema.pre('save', async function (next) {
  if (this.isNew && !this.parentCaseLogId) {
    let randomNumber;
    let caseLogExists = true;
    while (caseLogExists) {
      randomNumber = Math.floor(1000 + Math.random() * 9000);
      caseLogExists = await this.constructor.exists({ parentCaseLogId: 'APCL' + randomNumber });
    }
    this.parentCaseLogId = 'APCL' + randomNumber;
  }
  next();
});

const AdoptiveParentCaseLog = mongoose.model('AdoptiveParentCaseLog', adoptiveParentCaseLogSchema);
export default AdoptiveParentCaseLog;
