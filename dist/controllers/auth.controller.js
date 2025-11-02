"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.refreshToken = exports.logout = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const error_middleware_1 = require("../middleware/error.middleware");
const prisma = new client_1.PrismaClient();
const register = async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, department, position } = req.body;
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            throw new error_middleware_1.AppError('User with this email already exists', 400);
        }
        // Hash password
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        // Create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                firstName,
                lastName,
                department,
                position,
                role: req.body.role || 'EMPLOYEE',
            },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                department: true,
                position: true,
                createdAt: true,
            },
        });
        res.status(201).json({
            status: 'success',
            message: 'User registered successfully',
            data: { user },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        // Find user
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new error_middleware_1.AppError('Invalid email or password', 401);
        }
        // Check if user is active
        if (!user.isActive) {
            throw new error_middleware_1.AppError('Account is deactivated', 401);
        }
        // Verify password
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new error_middleware_1.AppError('Invalid email or password', 401);
        }
        // Update last login
        await prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
        });
        // Generate JWT token
        const jwtSecret = process.env.JWT_SECRET || 'default-secret';
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, jwtSecret, { expiresIn: '7d' });
        res.status(200).json({
            status: 'success',
            message: 'Login successful',
            data: {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                    department: user.department,
                    position: user.position,
                },
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
const logout = async (_req, res, next) => {
    try {
        // In a stateless JWT setup, logout is handled client-side by removing the token
        // For additional security, you could implement token blacklisting
        res.status(200).json({
            status: 'success',
            message: 'Logout successful',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.logout = logout;
const refreshToken = async (_req, res, next) => {
    try {
        // TODO: Implement refresh token logic
        res.status(501).json({
            status: 'error',
            message: 'Not implemented',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.refreshToken = refreshToken;
const forgotPassword = async (_req, res, next) => {
    try {
        // TODO: Implement forgot password logic
        res.status(501).json({
            status: 'error',
            message: 'Not implemented',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.forgotPassword = forgotPassword;
const resetPassword = async (_req, res, next) => {
    try {
        // TODO: Implement reset password logic
        res.status(501).json({
            status: 'error',
            message: 'Not implemented',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.resetPassword = resetPassword;
//# sourceMappingURL=auth.controller.js.map