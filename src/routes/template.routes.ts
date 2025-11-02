import { Router } from 'express';
import * as templateController from '../controllers/template.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// All template routes require authentication
router.use(authenticate);

// GET /api/v1/templates - Get all templates
router.get('/', templateController.getAllTemplates);

// GET /api/v1/templates/:id - Get template by ID
router.get('/:id', templateController.getTemplateById);

// POST /api/v1/templates - Create template (Admin/Manager only)
router.post('/', authorize('ADMIN', 'MANAGER'), templateController.createTemplate);

// PUT /api/v1/templates/:id - Update template (Admin/Manager only)
router.put('/:id', authorize('ADMIN', 'MANAGER'), templateController.updateTemplate);

// DELETE /api/v1/templates/:id - Delete template (Admin only)
router.delete('/:id', authorize('ADMIN'), templateController.deleteTemplate);

export default router;

