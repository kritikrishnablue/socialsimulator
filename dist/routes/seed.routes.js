"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const template_service_1 = require("../services/template.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
/**
 * Seed default email templates
 * POST /api/v1/seed/templates
 * Requires ADMIN role
 */
router.post('/templates', auth_middleware_1.authenticate, (0, auth_middleware_1.authorize)('ADMIN'), async (req, res) => {
    try {
        await (0, template_service_1.seedDefaultTemplates)();
        res.status(200).json({
            status: 'success',
            message: 'Default templates seeded successfully',
        });
    }
    catch (error) {
        console.error('Error seeding templates:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to seed templates',
        });
    }
});
exports.default = router;
//# sourceMappingURL=seed.routes.js.map