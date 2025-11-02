"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class EmailService {
    constructor() {
        this.initializeTransporter();
    }
    initializeTransporter() {
        // Check if SMTP credentials are configured
        if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
            console.log('⚠️  SMTP credentials not configured - email sending disabled');
            console.log('   To enable emails, add SMTP_USER and SMTP_PASSWORD to .env');
            // Create a dummy transporter that won't try to connect
            this.transporter = nodemailer_1.default.createTransport({
                streamTransport: true,
                newline: 'unix',
            });
            return;
        }
        // Configure based on environment
        const emailConfig = {
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        };
        this.transporter = nodemailer_1.default.createTransport(emailConfig);
    }
    /**
     * Send an email
     */
    async sendEmail(options) {
        try {
            const { to, subject, html, from, trackingId } = options;
            // Add tracking pixel if trackingId is provided
            let htmlWithTracking = html;
            if (trackingId) {
                const trackingPixel = this.generateTrackingPixel(trackingId);
                const trackedLinks = this.addLinkTracking(html, trackingId);
                htmlWithTracking = trackedLinks + trackingPixel;
            }
            const mailOptions = {
                from: from
                    ? `"${from.name}" <${from.address}>`
                    : `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM_ADDRESS}>`,
                to,
                subject,
                html: htmlWithTracking,
            };
            const info = await this.transporter.sendMail(mailOptions);
            console.log('✉️  Email sent:', {
                messageId: info.messageId,
                to,
                subject,
                preview: nodemailer_1.default.getTestMessageUrl(info), // For ethereal
            });
            return true;
        }
        catch (error) {
            console.error('❌ Email sending failed:', error);
            throw error;
        }
    }
    /**
     * Send campaign emails to multiple recipients
     */
    async sendCampaignEmails(campaignId, recipients, emailTemplate, subject, senderName, senderEmail) {
        console.log(`📧 Starting campaign email send: ${campaignId}`);
        console.log(`   Recipients: ${recipients.length}`);
        for (const recipient of recipients) {
            try {
                // Create unique tracking ID for this email
                const trackingId = `${campaignId}-${recipient.id}`;
                // Personalize email template
                const personalizedHtml = this.personalizeTemplate(emailTemplate, {
                    firstName: recipient.firstName,
                    lastName: recipient.lastName,
                    email: recipient.email,
                });
                // Send email
                await this.sendEmail({
                    to: recipient.email,
                    subject,
                    html: personalizedHtml,
                    from: {
                        name: senderName,
                        address: senderEmail,
                    },
                    trackingId,
                });
                // Update campaign target status
                await prisma.campaignTarget.updateMany({
                    where: {
                        campaignId,
                        userId: recipient.id,
                    },
                    data: {
                        status: 'sent',
                        sentAt: new Date(),
                    },
                });
                // Create event
                await prisma.event.create({
                    data: {
                        campaignId,
                        userId: recipient.id,
                        eventType: 'EMAIL_SENT',
                        timestamp: new Date(),
                    },
                });
                // Small delay to avoid rate limiting
                await this.delay(500);
            }
            catch (error) {
                console.error(`Failed to send email to ${recipient.email}:`, error);
                // Log failure but continue with other recipients
                await prisma.event.create({
                    data: {
                        campaignId,
                        userId: recipient.id,
                        eventType: 'EMAIL_SENT',
                        timestamp: new Date(),
                        metadata: {
                            error: 'Failed to send',
                        },
                    },
                });
            }
        }
        console.log(`✅ Campaign email send completed: ${campaignId}`);
    }
    /**
     * Generate tracking pixel HTML
     */
    generateTrackingPixel(trackingId) {
        const trackingUrl = `${process.env.FRONTEND_URL}/api/track/open/${trackingId}`;
        return `<img src="${trackingUrl}" width="1" height="1" alt="" style="display:none;" />`;
    }
    /**
     * Add tracking to links in HTML
     */
    addLinkTracking(html, trackingId) {
        const baseUrl = process.env.FRONTEND_URL || 'http://localhost:5000';
        // Replace links with tracking URLs
        return html.replace(/href="([^"]+)"/g, (match, url) => {
            // Skip if it's already a tracking URL
            if (url.includes('/track/click/'))
                return match;
            if (url.startsWith('#'))
                return match;
            // Create tracking URL - this will redirect to landing page
            const trackingUrl = `${baseUrl}/api/track/click/${trackingId}`;
            return `href="${trackingUrl}"`;
        });
    }
    /**
     * Personalize email template with user data
     */
    personalizeTemplate(template, data) {
        return template
            .replace(/\{\{firstName\}\}/g, data.firstName)
            .replace(/\{\{lastName\}\}/g, data.lastName)
            .replace(/\{\{email\}\}/g, data.email)
            .replace(/\{\{fullName\}\}/g, `${data.firstName} ${data.lastName}`);
    }
    /**
     * Verify SMTP connection
     */
    async verifyConnection() {
        // Skip verification if SMTP is not configured
        if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
            return true; // Return true to not block server startup
        }
        try {
            await this.transporter.verify();
            console.log('✅ SMTP connection verified');
            return true;
        }
        catch (error) {
            console.error('❌ SMTP connection failed:', error);
            return false;
        }
    }
    /**
     * Helper delay function
     */
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
exports.emailService = new EmailService();
//# sourceMappingURL=email.service.js.map