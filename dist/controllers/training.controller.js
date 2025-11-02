"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserTrainingResults = exports.submitTrainingResult = exports.getTrainingModuleById = exports.getTrainingModules = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getTrainingModules = async (req, res, next) => {
    try {
        // TODO: Implement training modules retrieval
        // This would typically come from a separate training content system
        const modules = [
            {
                id: '1',
                title: 'Introduction to Phishing',
                description: 'Learn the basics of phishing attacks and how to identify them',
                duration: 15,
                difficulty: 'BEGINNER',
            },
            {
                id: '2',
                title: 'Email Security Best Practices',
                description: 'Best practices for secure email communication',
                duration: 20,
                difficulty: 'INTERMEDIATE',
            },
            {
                id: '3',
                title: 'Advanced Threat Detection',
                description: 'Identify sophisticated phishing attempts',
                duration: 30,
                difficulty: 'ADVANCED',
            },
        ];
        res.status(200).json({
            status: 'success',
            data: { modules },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getTrainingModules = getTrainingModules;
const getTrainingModuleById = async (req, res, next) => {
    try {
        const { id } = req.params;
        // TODO: Implement single module retrieval with content
        res.status(501).json({
            status: 'error',
            message: 'Not implemented yet',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getTrainingModuleById = getTrainingModuleById;
const submitTrainingResult = async (req, res, next) => {
    try {
        const { campaignId, moduleTitle, score, timeSpent, completed, feedback } = req.body;
        const result = await prisma.trainingResult.create({
            data: {
                userId: req.user.id,
                campaignId,
                moduleTitle,
                score,
                timeSpent,
                completed,
                completedAt: completed ? new Date() : null,
                feedback,
            },
        });
        // Update awareness score if training completed
        if (completed) {
            await prisma.awarenessScore.upsert({
                where: { userId: req.user.id },
                update: {
                    trainingsCompleted: { increment: 1 },
                    lastCalculatedAt: new Date(),
                },
                create: {
                    userId: req.user.id,
                    trainingsCompleted: 1,
                },
            });
        }
        res.status(201).json({
            status: 'success',
            message: 'Training result submitted successfully',
            data: { result },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.submitTrainingResult = submitTrainingResult;
const getUserTrainingResults = async (req, res, next) => {
    try {
        const results = await prisma.trainingResult.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
        });
        res.status(200).json({
            status: 'success',
            data: { results },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserTrainingResults = getUserTrainingResults;
//# sourceMappingURL=training.controller.js.map