import { Router } from 'express';
import * as analyticsController from '../controllers/analytics.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// All analytics routes require authentication
router.use(authenticate);

// GET /api/v1/analytics/dashboard - Get dashboard overview (Admin/Manager only)
router.get('/dashboard', authorize('ADMIN', 'MANAGER'), analyticsController.getDashboardStats);

// GET /api/v1/analytics/campaigns/:id - Get campaign analytics
router.get('/campaigns/:id', analyticsController.getCampaignAnalytics);

// GET /api/v1/analytics/users/:id - Get user analytics
router.get('/users/:id', analyticsController.getUserAnalytics);

// GET /api/v1/analytics/departments - Get department-wise analytics (Admin/Manager only)
router.get('/departments', authorize('ADMIN', 'MANAGER'), analyticsController.getDepartmentAnalytics);

// GET /api/v1/analytics/trends - Get awareness trends (Admin/Manager only)
router.get('/trends', authorize('ADMIN', 'MANAGER'), analyticsController.getAwarenessTrends);

// GET /api/v1/analytics/top-performers - Get top performers (Admin/Manager only)
router.get('/top-performers', authorize('ADMIN', 'MANAGER'), analyticsController.getTopPerformers);

// GET /api/v1/analytics/at-risk - Get at-risk users (Admin/Manager only)
router.get('/at-risk', authorize('ADMIN', 'MANAGER'), analyticsController.getAtRiskUsers);

// POST /api/v1/analytics/update-scores - Update all awareness scores (Admin only)
router.post('/update-scores', authorize('ADMIN'), analyticsController.updateAwarenessScores);

// GET /api/v1/analytics/campaigns/:id/export - Export campaign data (Admin/Manager only)
router.get('/campaigns/:id/export', authorize('ADMIN', 'MANAGER'), analyticsController.exportCampaignData);

export default router;

