"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const campaignController = __importStar(require("../controllers/campaign.controller"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All campaign routes require authentication
router.use(auth_middleware_1.authenticate);
// GET /api/v1/campaigns - Get all campaigns
router.get('/', campaignController.getAllCampaigns);
// GET /api/v1/campaigns/:id - Get campaign by ID
router.get('/:id', campaignController.getCampaignById);
// POST /api/v1/campaigns - Create a new campaign (Admin/Manager only)
router.post('/', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), campaignController.createCampaign);
// PUT /api/v1/campaigns/:id - Update campaign (Admin/Manager only)
router.put('/:id', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), campaignController.updateCampaign);
// DELETE /api/v1/campaigns/:id - Delete campaign (Admin only)
router.delete('/:id', (0, auth_middleware_1.authorize)('ADMIN'), campaignController.deleteCampaign);
// POST /api/v1/campaigns/:id/launch - Launch campaign (Admin/Manager only)
router.post('/:id/launch', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), campaignController.launchCampaign);
// POST /api/v1/campaigns/:id/stop - Stop campaign (Admin/Manager only)
router.post('/:id/stop', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), campaignController.stopCampaign);
// GET /api/v1/campaigns/:id/targets - Get campaign targets
router.get('/:id/targets', campaignController.getCampaignTargets);
// POST /api/v1/campaigns/:id/targets - Add targets to campaign (Admin/Manager only)
router.post('/:id/targets', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), campaignController.addCampaignTargets);
exports.default = router;
//# sourceMappingURL=campaign.routes.js.map