import { Router } from 'express';
import * as trainingController from '../controllers/training.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// All training routes require authentication
router.use(authenticate);

// GET /api/v1/training/modules - Get all training modules
router.get('/modules', trainingController.getTrainingModules);

// GET /api/v1/training/modules/:id - Get training module by ID
router.get('/modules/:id', trainingController.getTrainingModuleById);

// POST /api/v1/training/results - Submit training result
router.post('/results', trainingController.submitTrainingResult);

// GET /api/v1/training/results/me - Get current user's training results
router.get('/results/me', trainingController.getUserTrainingResults);

export default router;

