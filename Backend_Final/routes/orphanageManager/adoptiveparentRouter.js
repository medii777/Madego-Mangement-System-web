import express from 'express';
import {
  createAdoptiveParent,
  getSingleAdoptiveParent,
  getAdoptiveParent,
  updateAdoptiveParent,
  deleteAdoptiveParent,
} from '../../controllers/orphanageManager/adoptiveParentProfileController.js';

const router = express.Router();

router.route('/getAdoptiveParent').get(getAdoptiveParent);
router.route('/getAdoptiveParent/:adoptiveParentId').get(getSingleAdoptiveParent);
router.route('/Create_Adoptive_Parent').post(createAdoptiveParent);
router.route('/Create_Parent').post(createAdoptiveParent);
router.route('/Update_AdoptiveParent/:adoptiveParentId').put(updateAdoptiveParent);
router.route('/Delete_AdoptiveParent/:id').delete(deleteAdoptiveParent);

export default router;
