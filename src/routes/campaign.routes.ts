import { Router } from 'express';
import * as campaignController from '../controllers/campaign.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// All campaign routes require authentication
router.use(authenticate);

// GET /api/v1/campaigns - Get all campaigns
router.get('/', campaignController.getAllCampaigns);

// GET /api/v1/campaigns/:id - Get campaign by ID
router.get('/:id', campaignController.getCampaignById);

// POST /api/v1/campaigns - Create a new campaign (Admin/Manager only)
router.post('/', authorize('ADMIN', 'MANAGER'), campaignController.createCampaign);

// PUT /api/v1/campaigns/:id - Update campaign (Admin/Manager only)
router.put('/:id', authorize('ADMIN', 'MANAGER'), campaignController.updateCampaign);

// DELETE /api/v1/campaigns/:id - Delete campaign (Admin only)
router.delete('/:id', authorize('ADMIN'), campaignController.deleteCampaign);

// POST /api/v1/campaigns/:id/launch - Launch campaign (Admin/Manager only)
router.post('/:id/launch', authorize('ADMIN', 'MANAGER'), campaignController.launchCampaign);

// POST /api/v1/campaigns/:id/stop - Stop campaign (Admin/Manager only)
router.post('/:id/stop', authorize('ADMIN', 'MANAGER'), campaignController.stopCampaign);

// GET /api/v1/campaigns/:id/targets - Get campaign targets
router.get('/:id/targets', campaignController.getCampaignTargets);

// POST /api/v1/campaigns/:id/targets - Add targets to campaign (Admin/Manager only)
router.post('/:id/targets', authorize('ADMIN', 'MANAGER'), campaignController.addCampaignTargets);

export default router;

