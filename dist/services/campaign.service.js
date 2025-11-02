"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.campaignService = void 0;
const client_1 = require("@prisma/client");
const email_service_1 = require("./email.service");
const node_cron_1 = __importDefault(require("node-cron"));
const prisma = new client_1.PrismaClient();
class CampaignService {
    constructor() {
        this.scheduledCampaigns = new Map();
        // Initialize scheduled campaigns on startup
        this.initializeScheduledCampaigns();
    }
    /**
     * Initialize and schedule all pending campaigns
     */
    async initializeScheduledCampaigns() {
        try {
            const scheduledCampaigns = await prisma.campaign.findMany({
                where: {
                    status: 'SCHEDULED',
                    scheduledAt: {
                        gte: new Date(),
                    },
                },
            });
            for (const campaign of scheduledCampaigns) {
                await this.scheduleCampaign(campaign.id, campaign.scheduledAt);
            }
            console.log(`📅 Initialized ${scheduledCampaigns.length} scheduled campaigns`);
        }
        catch (error) {
            console.error('Failed to initialize scheduled campaigns:', error);
        }
    }
    /**
     * Schedule a campaign to run at a specific time
     */
    async scheduleCampaign(campaignId, scheduledAt) {
        try {
            // Cancel existing schedule if any
            this.cancelScheduledCampaign(campaignId);
            const scheduledTime = new Date(scheduledAt);
            const now = new Date();
            if (scheduledTime <= now) {
                // If scheduled time is in the past or now, launch immediately
                await this.launchCampaign(campaignId);
                return;
            }
            // Calculate cron expression from date
            const cronExpression = this.dateToCron(scheduledTime);
            // Schedule the campaign
            const task = node_cron_1.default.schedule(cronExpression, async () => {
                await this.launchCampaign(campaignId);
                this.scheduledCampaigns.delete(campaignId);
            });
            this.scheduledCampaigns.set(campaignId, { campaignId, task });
            console.log(`📅 Campaign ${campaignId} scheduled for ${scheduledTime}`);
        }
        catch (error) {
            console.error(`Failed to schedule campaign ${campaignId}:`, error);
            throw error;
        }
    }
    /**
     * Cancel a scheduled campaign
     */
    cancelScheduledCampaign(campaignId) {
        const scheduled = this.scheduledCampaigns.get(campaignId);
        if (scheduled) {
            scheduled.task.stop();
            this.scheduledCampaigns.delete(campaignId);
            console.log(`🚫 Cancelled scheduled campaign: ${campaignId}`);
        }
    }
    /**
     * Launch a campaign immediately
     */
    async launchCampaign(campaignId) {
        try {
            console.log(`🚀 Launching campaign: ${campaignId}`);
            // Get campaign details
            const campaign = await prisma.campaign.findUnique({
                where: { id: campaignId },
                include: {
                    targets: {
                        include: {
                            user: true,
                        },
                    },
                },
            });
            if (!campaign) {
                throw new Error('Campaign not found');
            }
            // Update campaign status
            await prisma.campaign.update({
                where: { id: campaignId },
                data: {
                    status: 'ACTIVE',
                    startedAt: new Date(),
                },
            });
            // Prepare recipients
            const recipients = campaign.targets.map((target) => ({
                id: target.user.id,
                email: target.user.email,
                firstName: target.user.firstName,
                lastName: target.user.lastName,
            }));
            // Send emails
            await email_service_1.emailService.sendCampaignEmails(campaignId, recipients, campaign.emailBody, campaign.subject, campaign.senderName, campaign.senderEmail);
            // Update campaign statistics
            await this.updateCampaignStats(campaignId);
            console.log(`✅ Campaign launched successfully: ${campaignId}`);
        }
        catch (error) {
            console.error(`Failed to launch campaign ${campaignId}:`, error);
            // Update campaign status to reflect error
            await prisma.campaign.update({
                where: { id: campaignId },
                data: {
                    status: 'CANCELLED',
                },
            });
            throw error;
        }
    }
    /**
     * Stop an active campaign
     */
    async stopCampaign(campaignId) {
        try {
            // Cancel scheduled task if exists
            this.cancelScheduledCampaign(campaignId);
            // Update campaign status
            await prisma.campaign.update({
                where: { id: campaignId },
                data: {
                    status: 'COMPLETED',
                    completedAt: new Date(),
                },
            });
            // Update final statistics
            await this.updateCampaignStats(campaignId);
            console.log(`⏹️  Campaign stopped: ${campaignId}`);
        }
        catch (error) {
            console.error(`Failed to stop campaign ${campaignId}:`, error);
            throw error;
        }
    }
    /**
     * Update campaign statistics
     */
    async updateCampaignStats(campaignId) {
        try {
            const targets = await prisma.campaignTarget.findMany({
                where: { campaignId },
            });
            const totalTargets = targets.length;
            const emailsSent = targets.filter((t) => t.sentAt).length;
            const emailsOpened = targets.filter((t) => t.openedAt).length;
            const linksClicked = targets.filter((t) => t.clickedAt).length;
            const dataSubmitted = targets.filter((t) => t.submittedAt).length;
            const phishingReported = targets.filter((t) => t.reportedAt).length;
            const openRate = totalTargets > 0 ? (emailsOpened / emailsSent) * 100 : 0;
            const clickRate = totalTargets > 0 ? (linksClicked / emailsSent) * 100 : 0;
            const submitRate = totalTargets > 0 ? (dataSubmitted / emailsSent) * 100 : 0;
            const reportRate = totalTargets > 0 ? (phishingReported / emailsSent) * 100 : 0;
            // Calculate average times
            const clickTimes = targets
                .filter((t) => t.clickedAt && t.sentAt)
                .map((t) => (t.clickedAt.getTime() - t.sentAt.getTime()) / 1000);
            const reportTimes = targets
                .filter((t) => t.reportedAt && t.sentAt)
                .map((t) => (t.reportedAt.getTime() - t.sentAt.getTime()) / 1000);
            const averageTimeToClick = clickTimes.length > 0
                ? Math.round(clickTimes.reduce((a, b) => a + b, 0) / clickTimes.length)
                : null;
            const averageTimeToReport = reportTimes.length > 0
                ? Math.round(reportTimes.reduce((a, b) => a + b, 0) / reportTimes.length)
                : null;
            // Upsert campaign stats
            await prisma.campaignStats.upsert({
                where: { campaignId },
                update: {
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
                },
                create: {
                    campaignId,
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
                },
            });
        }
        catch (error) {
            console.error(`Failed to update campaign stats for ${campaignId}:`, error);
        }
    }
    /**
     * Convert Date to cron expression
     */
    dateToCron(date) {
        const minutes = date.getMinutes();
        const hours = date.getHours();
        const dayOfMonth = date.getDate();
        const month = date.getMonth() + 1;
        const dayOfWeek = '*';
        return `${minutes} ${hours} ${dayOfMonth} ${month} ${dayOfWeek}`;
    }
    /**
     * Get all scheduled campaigns
     */
    getScheduledCampaigns() {
        return Array.from(this.scheduledCampaigns.keys());
    }
}
exports.campaignService = new CampaignService();
//# sourceMappingURL=campaign.service.js.map