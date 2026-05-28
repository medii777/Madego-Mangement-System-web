import express from 'express';
import {
  createAdoptiveParentCaseLog,
  getAdoptiveParentCaseLog,
  updateAdoptiveParentCaseLog,
  deleteAdoptiveParentCaseLog,
} from '../../controllers/socialWorker/adoptiveParentCaseLogController.js';

const router = express.Router();

router.route('/getAdoptiveParentCaseLog').get(getAdoptiveParentCaseLog);
router.route('/Create_AdoptiveParentCaseLog').post(createAdoptiveParentCaseLog);
router.route('/Update_AdoptiveParentCaseLog/:id').put(updateAdoptiveParentCaseLog);
router.route('/Delete_AdoptiveParentCaseLog/:id').delete(deleteAdoptiveParentCaseLog);

export default router;
