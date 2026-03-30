import express from "express";
import { 
    createCaseLog,
    getCaseLogs
} from '../../controllers/socialWorker/unifiedCaseLogController.js';

const router = express.Router();

// Unified case log creation endpoint
router
    .route('/createCaseLog')
    .post(createCaseLog);

// Get all case logs (with optional filtering)
router
    .route('/getCaseLogs')
    .get(getCaseLogs);

export default router;
