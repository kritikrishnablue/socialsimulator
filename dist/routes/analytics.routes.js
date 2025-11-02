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
const analyticsController = __importStar(require("../controllers/analytics.controller"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
// All analytics routes require authentication
router.use(auth_middleware_1.authenticate);
// GET /api/v1/analytics/dashboard - Get dashboard overview (Admin/Manager only)
router.get('/dashboard', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.getDashboardStats);
// GET /api/v1/analytics/campaigns/:id - Get campaign analytics
router.get('/campaigns/:id', analyticsController.getCampaignAnalytics);
// GET /api/v1/analytics/users/:id - Get user analytics
router.get('/users/:id', analyticsController.getUserAnalytics);
// GET /api/v1/analytics/departments - Get department-wise analytics (Admin/Manager only)
router.get('/departments', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.getDepartmentAnalytics);
// GET /api/v1/analytics/trends - Get awareness trends (Admin/Manager only)
router.get('/trends', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.getAwarenessTrends);
// GET /api/v1/analytics/top-performers - Get top performers (Admin/Manager only)
router.get('/top-performers', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.getTopPerformers);
// GET /api/v1/analytics/at-risk - Get at-risk users (Admin/Manager only)
router.get('/at-risk', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.getAtRiskUsers);
// POST /api/v1/analytics/update-scores - Update all awareness scores (Admin only)
router.post('/update-scores', (0, auth_middleware_1.authorize)('ADMIN'), analyticsController.updateAwarenessScores);
// GET /api/v1/analytics/campaigns/:id/export - Export campaign data (Admin/Manager only)
router.get('/campaigns/:id/export', (0, auth_middleware_1.authorize)('ADMIN', 'MANAGER'), analyticsController.exportCampaignData);
exports.default = router;
//# sourceMappingURL=analytics.routes.js.map