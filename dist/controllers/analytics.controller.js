"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportCampaignData = exports.updateAwarenessScores = exports.getAtRiskUsers = exports.getTopPerformers = exports.getAwarenessTrends = exports.getDepartmentAnalytics = exports.getUserAnalytics = exports.getCampaignAnalytics = exports.getDashboardStats = void 0;
const client_1 = require("@prisma/client");
const analytics_service_1 = require("../services/analytics.service");
const prisma = new client_1.PrismaClient();
const getDashboardStats = async (_req, res, next) => {
    try {
        const stats = await analytics_service_1.analyticsService.getOverallStats();
        res.status(200).json({
            status: 'success',
            data: { stats },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDashboardStats = getDashboardStats;
const getCampaignAnalytics = async (req, res, next) => {
    try {
        const { id } = req.params;
        const metrics = await analytics_service_1.analyticsService.calculateCampaignMetrics(id);
        res.status(200).json({
            status: 'success',
            data: { metrics },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCampaignAnalytics = getCampaignAnalytics;
const getUserAnalytics = async (req, res, next) => {
    try {
        const { id } = req.params;
        const metrics = await analytics_service_1.analyticsService.getUserMetrics(id);
        res.status(200).json({
            status: 'success',
            data: { metrics },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserAnalytics = getUserAnalytics;
const getDepartmentAnalytics = async (_req, res, next) => {
    try {
        const departments = await analytics_service_1.analyticsService.getAllDepartmentsMetrics();
        res.status(200).json({
            status: 'success',
            data: { departments },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getDepartmentAnalytics = getDepartmentAnalytics;
const getAwarenessTrends = async (req, res, next) => {
    try {
        const { days = '30' } = req.query;
        const trends = await analytics_service_1.analyticsService.getTrendData(parseInt(days));
        res.status(200).json({
            status: 'success',
            data: { trends },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAwarenessTrends = getAwarenessTrends;
const getTopPerformers = async (req, res, next) => {
    try {
        const { limit = '10' } = req.query;
        const performers = await analytics_service_1.analyticsService.getTopPerformers(parseInt(limit));
        res.status(200).json({
            status: 'success',
            data: { performers },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getTopPerformers = getTopPerformers;
const getAtRiskUsers = async (req, res, next) => {
    try {
        const { limit = '10' } = req.query;
        const users = await analytics_service_1.analyticsService.getAtRiskUsers(parseInt(limit));
        res.status(200).json({
            status: 'success',
            data: { users },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAtRiskUsers = getAtRiskUsers;
const updateAwarenessScores = async (_req, res, next) => {
    try {
        await analytics_service_1.analyticsService.updateAllAwarenessScores();
        res.status(200).json({
            status: 'success',
            message: 'Awareness scores updated successfully',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateAwarenessScores = updateAwarenessScores;
const exportCampaignData = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { format = 'csv' } = req.query;
        const campaign = await prisma.campaign.findUnique({
            where: { id },
            include: {
                targets: {
                    include: {
                        user: {
                            select: {
                                firstName: true,
                                lastName: true,
                                email: true,
                                department: true,
                            },
                        },
                    },
                },
            },
        });
        if (!campaign) {
            return res.status(404).json({
                status: 'error',
                message: 'Campaign not found',
            });
        }
        if (format === 'csv') {
            // Generate CSV
            const headers = ['Name', 'Email', 'Department', 'Status', 'Sent At', 'Opened At', 'Clicked At', 'Submitted At', 'Reported At'];
            const rows = campaign.targets.map(t => [
                `${t.user.firstName} ${t.user.lastName}`,
                t.user.email,
                t.user.department || 'N/A',
                t.status,
                t.sentAt ? t.sentAt.toISOString() : '',
                t.openedAt ? t.openedAt.toISOString() : '',
                t.clickedAt ? t.clickedAt.toISOString() : '',
                t.submittedAt ? t.submittedAt.toISOString() : '',
                t.reportedAt ? t.reportedAt.toISOString() : '',
            ]);
            const csv = [
                headers.join(','),
                ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
            ].join('\n');
            res.setHeader('Content-Type', 'text/csv');
            res.setHeader('Content-Disposition', `attachment; filename="campaign-${campaign.name.replace(/\s+/g, '-')}.csv"`);
            return res.send(csv);
        }
        return res.status(400).json({
            status: 'error',
            message: 'Unsupported format. Use format=csv',
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.exportCampaignData = exportCampaignData;
//# sourceMappingURL=analytics.controller.js.map