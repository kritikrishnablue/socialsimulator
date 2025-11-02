"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserAwarenessScore = exports.deleteUser = exports.updateUser = exports.getUserById = exports.getCurrentUser = exports.getAllUsers = void 0;
const client_1 = require("@prisma/client");
const error_middleware_1 = require("../middleware/error.middleware");
const prisma = new client_1.PrismaClient();
const getAllUsers = async (req, res, next) => {
    try {
        const { department, role, page = 1, limit = 10 } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const where = {};
        if (department)
            where.department = department;
        if (role)
            where.role = role;
        const [users, total] = await Promise.all([
            prisma.user.findMany({
                where,
                skip,
                take: Number(limit),
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    department: true,
                    position: true,
                    isActive: true,
                    createdAt: true,
                    lastLoginAt: true,
                },
                orderBy: { createdAt: 'desc' },
            }),
            prisma.user.count({ where }),
        ]);
        res.status(200).json({
            status: 'success',
            data: {
                users,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit)),
                },
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllUsers = getAllUsers;
const getCurrentUser = async (req, res, next) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.id },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                department: true,
                position: true,
                isActive: true,
                createdAt: true,
                lastLoginAt: true,
            },
        });
        if (!user) {
            throw new error_middleware_1.AppError('User not found', 404);
        }
        res.status(200).json({
            status: 'success',
            data: { user },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCurrentUser = getCurrentUser;
const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                department: true,
                position: true,
                isActive: true,
                createdAt: true,
                lastLoginAt: true,
            },
        });
        if (!user) {
            throw new error_middleware_1.AppError('User not found', 404);
        }
        res.status(200).json({
            status: 'success',
            data: { user },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, department, position, role, isActive } = req.body;
        const user = await prisma.user.update({
            where: { id },
            data: {
                firstName,
                lastName,
                department,
                position,
                role,
                isActive,
            },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                department: true,
                position: true,
                isActive: true,
                updatedAt: true,
            },
        });
        res.status(200).json({
            status: 'success',
            message: 'User updated successfully',
            data: { user },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Prevent self-deletion
        if (id === req.user.id) {
            throw new error_middleware_1.AppError('Cannot delete your own account', 400);
        }
        await prisma.user.delete({
            where: { id },
        });
        res.status(200).json({
            status: 'success',
            message: 'User deleted successfully',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteUser = deleteUser;
const getUserAwarenessScore = async (req, res, next) => {
    try {
        const { id } = req.params;
        const awarenessScore = await prisma.awarenessScore.findUnique({
            where: { userId: id },
        });
        if (!awarenessScore) {
            // Return default score if not found
            return res.status(200).json({
                status: 'success',
                data: {
                    awarenessScore: {
                        userId: id,
                        currentScore: 0,
                        previousScore: 0,
                        totalCampaigns: 0,
                        phishingReported: 0,
                        phishingClicked: 0,
                        trainingsCompleted: 0,
                    },
                },
            });
        }
        res.status(200).json({
            status: 'success',
            data: { awarenessScore },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserAwarenessScore = getUserAwarenessScore;
//# sourceMappingURL=user.controller.js.map