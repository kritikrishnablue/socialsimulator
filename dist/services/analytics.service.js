"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class AnalyticsService {
    /**
     * Calculate comprehensive metrics for a campaign
     */
    async calculateCampaignMetrics(campaignId) {
        const campaign = await prisma.campaign.findUnique({
            where: { id: campaignId },
            include: {
                targets: true,
                statistics: true,
            },
        });
        if (!campaign) {
            throw new Error('Campaign not found');
        }
        const targets = campaign.targets;
        const totalTargets = targets.length;
        const emailsSent = targets.filter(t => t.sentAt).length;
        const emailsOpened = targets.filter(t => t.openedAt).length;
        const linksClicked = targets.filter(t => t.clickedAt).length;
        const dataSubmitted = targets.filter(t => t.submittedAt).length;
        const phishingReported = targets.filter(t => t.reportedAt).length;
        const openRate = emailsSent > 0 ? (emailsOpened / emailsSent) * 100 : 0;
        const clickRate = emailsSent > 0 ? (linksClicked / emailsSent) * 100 : 0;
        const submitRate = emailsSent > 0 ? (dataSubmitted / emailsSent) * 100 : 0;
        const reportRate = emailsSent > 0 ? (phishingReported / emailsSent) * 100 : 0;
        // Calculate average time to click
        const clickTimes = targets
            .filter(t => t.clickedAt && t.sentAt)
            .map(t => (t.clickedAt.getTime() - t.sentAt.getTime()) / 1000);
        const averageTimeToClick = clickTimes.length > 0
            ? Math.round(clickTimes.reduce((a, b) => a + b, 0) / clickTimes.length)
            : null;
        // Calculate average time to report
        const reportTimes = targets
            .filter(t => t.reportedAt && t.sentAt)
            .map(t => (t.reportedAt.getTime() - t.sentAt.getTime()) / 1000);
        const averageTimeToReport = reportTimes.length > 0
            ? Math.round(reportTimes.reduce((a, b) => a + b, 0) / reportTimes.length)
            : null;
        // Determine vulnerability level
        let vulnerability;
        if (clickRate > 30) {
            vulnerability = 'HIGH';
        }
        else if (clickRate > 15) {
            vulnerability = 'MEDIUM';
        }
        else {
            vulnerability = 'LOW';
        }
        return {
            campaignId,
            campaignName: campaign.name,
            totalTargets,
            emailsSent,
            emailsOpened,
            linksClicked,
            dataSubmitted,
            phishingReported,
            openRate,
            clickRate,
            submitRate,
            reportRate,
            averageTimeToClick,
            averageTimeToReport,
            vulnerability,
        };
    }
    /**
     * Calculate awareness score for a user
     * Score is based on:
     * - Reported phishing: +10 points each
     * - Trainings completed: +5 points each
     * - Links clicked: -15 points each
     * - Data submitted: -25 points each
     */
    async calculateUserAwarenessScore(userId) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                campaignTargets: true,
                trainingResults: {
                    where: { completed: true },
                },
            },
        });
        if (!user) {
            throw new Error('User not found');
        }
        const targets = user.campaignTargets;
        const phishingReported = targets.filter(t => t.reportedAt).length;
        const phishingClicked = targets.filter(t => t.clickedAt).length;
        const dataSubmitted = targets.filter(t => t.submittedAt).length;
        const trainingsCompleted = user.trainingResults.length;
        // Calculate raw score
        let score = 50; // Start at 50 (neutral)
        score += phishingReported * 10; // +10 for each report
        score += trainingsCompleted * 5; // +5 for each training
        score -= phishingClicked * 15; // -15 for each click
        score -= dataSubmitted * 25; // -25 for each submission
        // Normalize to 0-100 range
        score = Math.max(0, Math.min(100, score));
        return score;
    }
    /**
     * Get comprehensive metrics for a user
     */
    async getUserMetrics(userId) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                campaignTargets: {
                    include: {
                        campaign: true,
                    },
                },
            },
        });
        if (!user) {
            throw new Error('User not found');
        }
        const targets = user.campaignTargets;
        const totalCampaigns = new Set(targets.map(t => t.campaignId)).size;
        const emailsOpened = targets.filter(t => t.openedAt).length;
        const linksClicked = targets.filter(t => t.clickedAt).length;
        const dataSubmitted = targets.filter(t => t.submittedAt).length;
        const phishingReported = targets.filter(t => t.reportedAt).length;
        const awarenessScore = await this.calculateUserAwarenessScore(userId);
        // Determine risk level
        let riskLevel;
        if (awarenessScore < 40) {
            riskLevel = 'HIGH';
        }
        else if (awarenessScore < 70) {
            riskLevel = 'MEDIUM';
        }
        else {
            riskLevel = 'LOW';
        }
        // Get last campaign date
        const lastTarget = targets
            .filter(t => t.sentAt)
            .sort((a, b) => b.sentAt.getTime() - a.sentAt.getTime())[0];
        return {
            userId,
            userName: `${user.firstName} ${user.lastName}`,
            email: user.email,
            department: user.department,
            totalCampaigns,
            emailsOpened,
            linksClicked,
            dataSubmitted,
            phishingReported,
            awarenessScore,
            riskLevel,
            lastCampaignDate: lastTarget?.sentAt || null,
        };
    }
    /**
     * Get department-level metrics
     */
    async getDepartmentMetrics(department) {
        const users = await prisma.user.findMany({
            where: {
                department,
                role: 'EMPLOYEE',
            },
            include: {
                campaignTargets: true,
            },
        });
        if (users.length === 0) {
            throw new Error('No users found in department');
        }
        const employeeCount = users.length;
        // Calculate aggregate metrics
        let totalClicked = 0;
        let totalReported = 0;
        let totalTargets = 0;
        const campaignIds = new Set();
        for (const user of users) {
            for (const target of user.campaignTargets) {
                totalTargets++;
                campaignIds.add(target.campaignId);
                if (target.clickedAt)
                    totalClicked++;
                if (target.reportedAt)
                    totalReported++;
            }
        }
        const clickRate = totalTargets > 0 ? (totalClicked / totalTargets) * 100 : 0;
        const reportRate = totalTargets > 0 ? (totalReported / totalTargets) * 100 : 0;
        // Calculate average awareness score
        const scores = await Promise.all(users.map(user => this.calculateUserAwarenessScore(user.id)));
        const averageAwarenessScore = scores.length > 0
            ? scores.reduce((a, b) => a + b, 0) / scores.length
            : 0;
        // Determine risk level
        let riskLevel;
        if (averageAwarenessScore < 40) {
            riskLevel = 'HIGH';
        }
        else if (averageAwarenessScore < 70) {
            riskLevel = 'MEDIUM';
        }
        else {
            riskLevel = 'LOW';
        }
        return {
            department,
            employeeCount,
            averageAwarenessScore,
            totalCampaigns: campaignIds.size,
            totalClicked,
            totalReported,
            clickRate,
            reportRate,
            riskLevel,
        };
    }
    /**
     * Get all departments metrics
     */
    async getAllDepartmentsMetrics() {
        const departments = await prisma.user.groupBy({
            by: ['department'],
            where: {
                department: { not: null },
                role: 'EMPLOYEE',
            },
        });
        const metrics = await Promise.all(departments
            .filter(d => d.department !== null)
            .map(d => this.getDepartmentMetrics(d.department)));
        return metrics.sort((a, b) => a.averageAwarenessScore - b.averageAwarenessScore);
    }
    /**
     * Get trend data over time
     */
    async getTrendData(days = 30) {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        const campaigns = await prisma.campaign.findMany({
            where: {
                startedAt: {
                    gte: startDate,
                    lte: endDate,
                },
                status: {
                    in: ['ACTIVE', 'COMPLETED'],
                },
            },
            include: {
                statistics: true,
            },
        });
        // Group by date
        const trendMap = new Map();
        for (const campaign of campaigns) {
            if (!campaign.startedAt || !campaign.statistics)
                continue;
            const dateKey = campaign.startedAt.toISOString().split('T')[0];
            if (!trendMap.has(dateKey)) {
                trendMap.set(dateKey, {
                    openRates: [],
                    clickRates: [],
                    reportRates: [],
                });
            }
            const data = trendMap.get(dateKey);
            data.openRates.push(campaign.statistics.openRate);
            data.clickRates.push(campaign.statistics.clickRate);
            data.reportRates.push(campaign.statistics.reportRate);
        }
        // Calculate averages
        const trends = [];
        for (const [date, data] of trendMap.entries()) {
            trends.push({
                date,
                openRate: data.openRates.reduce((a, b) => a + b, 0) / data.openRates.length,
                clickRate: data.clickRates.reduce((a, b) => a + b, 0) / data.clickRates.length,
                reportRate: data.reportRates.reduce((a, b) => a + b, 0) / data.reportRates.length,
                averageScore: 0, // Will be calculated separately
            });
        }
        return trends.sort((a, b) => a.date.localeCompare(b.date));
    }
    /**
     * Get top performers (highest awareness scores)
     */
    async getTopPerformers(limit = 10) {
        const users = await prisma.user.findMany({
            where: { role: 'EMPLOYEE' },
            take: 100, // Limit initial query
        });
        const userMetrics = await Promise.all(users.map(user => this.getUserMetrics(user.id)));
        return userMetrics
            .sort((a, b) => b.awarenessScore - a.awarenessScore)
            .slice(0, limit);
    }
    /**
     * Get at-risk users (lowest awareness scores)
     */
    async getAtRiskUsers(limit = 10) {
        const users = await prisma.user.findMany({
            where: { role: 'EMPLOYEE' },
            take: 100,
        });
        const userMetrics = await Promise.all(users.map(user => this.getUserMetrics(user.id)));
        return userMetrics
            .filter(m => m.riskLevel === 'HIGH' || m.riskLevel === 'MEDIUM')
            .sort((a, b) => a.awarenessScore - b.awarenessScore)
            .slice(0, limit);
    }
    /**
     * Update all awareness scores in database
     */
    async updateAllAwarenessScores() {
        const users = await prisma.user.findMany({
            where: { role: 'EMPLOYEE' },
        });
        for (const user of users) {
            const currentScore = await this.calculateUserAwarenessScore(user.id);
            const existing = await prisma.awarenessScore.findUnique({
                where: { userId: user.id },
            });
            await prisma.awarenessScore.upsert({
                where: { userId: user.id },
                update: {
                    previousScore: existing?.currentScore || 0,
                    currentScore,
                    lastCalculatedAt: new Date(),
                },
                create: {
                    userId: user.id,
                    currentScore,
                    previousScore: 0,
                    lastCalculatedAt: new Date(),
                },
            });
        }
        console.log(`✅ Updated awareness scores for ${users.length} users`);
    }
    /**
     * Get overall platform statistics
     */
    async getOverallStats() {
        const [totalUsers, totalCampaigns, activeCampaigns, completedCampaigns, totalEvents,] = await Promise.all([
            prisma.user.count({ where: { role: 'EMPLOYEE' } }),
            prisma.campaign.count(),
            prisma.campaign.count({ where: { status: 'ACTIVE' } }),
            prisma.campaign.count({ where: { status: 'COMPLETED' } }),
            prisma.event.count(),
        ]);
        // Get employee user IDs
        const employees = await prisma.user.findMany({
            where: { role: 'EMPLOYEE' },
            select: { id: true },
        });
        const employeeIds = employees.map(e => e.id);
        // Calculate average awareness score for employees
        const avgAwarenessScore = await prisma.awarenessScore.aggregate({
            _avg: { currentScore: true },
            where: {
                userId: { in: employeeIds },
            },
        });
        // Calculate total clicks and reports
        const targets = await prisma.campaignTarget.findMany();
        const totalClicks = targets.filter(t => t.clickedAt).length;
        const totalReports = targets.filter(t => t.reportedAt).length;
        const totalSubmissions = targets.filter(t => t.submittedAt).length;
        return {
            totalUsers,
            totalCampaigns,
            activeCampaigns,
            completedCampaigns,
            totalEvents,
            averageAwarenessScore: avgAwarenessScore._avg?.currentScore || 0,
            totalClicks,
            totalReports,
            totalSubmissions,
            clickRate: targets.length > 0 ? (totalClicks / targets.length) * 100 : 0,
            reportRate: targets.length > 0 ? (totalReports / targets.length) * 100 : 0,
        };
    }
}
exports.analyticsService = new AnalyticsService();
//# sourceMappingURL=analytics.service.js.map