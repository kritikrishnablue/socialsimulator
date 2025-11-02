import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// All user routes require authentication
router.use(authenticate);

// GET /api/v1/users - Get all users (Admin/Manager only)
router.get('/', authorize('ADMIN', 'MANAGER'), userController.getAllUsers);

// GET /api/v1/users/me - Get current user profile
router.get('/me', userController.getCurrentUser);

// GET /api/v1/users/:id - Get user by ID (Admin/Manager only)
router.get('/:id', authorize('ADMIN', 'MANAGER'), userController.getUserById);

// PUT /api/v1/users/:id - Update user (Admin only)
router.put('/:id', authorize('ADMIN'), userController.updateUser);

// DELETE /api/v1/users/:id - Delete user (Admin only)
router.delete('/:id', authorize('ADMIN'), userController.deleteUser);

// GET /api/v1/users/:id/awareness-score - Get user awareness score
router.get('/:id/awareness-score', userController.getUserAwarenessScore);

export default router;

