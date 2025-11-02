import { Router, Request, Response } from 'express';
import { seedDefaultTemplates } from '../services/template.service';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

/**
 * Seed default email templates
 * POST /api/v1/seed/templates
 * Requires ADMIN role
 */
router.post('/templates', authenticate, authorize('ADMIN'), async (req: Request, res: Response) => {
  try {
    await seedDefaultTemplates();

    res.status(200).json({
      status: 'success',
      message: 'Default templates seeded successfully',
    });
  } catch (error) {
    console.error('Error seeding templates:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to seed templates',
    });
  }
});

export default router;

