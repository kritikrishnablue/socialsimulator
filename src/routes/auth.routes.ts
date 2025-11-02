import { Router } from 'express';
import * as authController from '../controllers/auth.controller';

const router = Router();

// POST /api/v1/auth/register - Register a new user
router.post('/register', authController.register);

// POST /api/v1/auth/login - Login user
router.post('/login', authController.login);

// POST /api/v1/auth/logout - Logout user
router.post('/logout', authController.logout);

// POST /api/v1/auth/refresh - Refresh access token
router.post('/refresh', authController.refreshToken);

// POST /api/v1/auth/forgot-password - Request password reset
router.post('/forgot-password', authController.forgotPassword);

// POST /api/v1/auth/reset-password - Reset password
router.post('/reset-password', authController.resetPassword);

export default router;

