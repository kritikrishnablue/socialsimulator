interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    from?: {
        name: string;
        address: string;
    };
    trackingId?: string;
}
declare class EmailService {
    private transporter;
    constructor();
    private initializeTransporter;
    /**
     * Send an email
     */
    sendEmail(options: EmailOptions): Promise<boolean>;
    /**
     * Send campaign emails to multiple recipients
     */
    sendCampaignEmails(campaignId: string, recipients: Array<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
    }>, emailTemplate: string, subject: string, senderName: string, senderEmail: string): Promise<void>;
    /**
     * Generate tracking pixel HTML
     */
    private generateTrackingPixel;
    /**
     * Add tracking to links in HTML
     */
    private addLinkTracking;
    /**
     * Personalize email template with user data
     */
    private personalizeTemplate;
    /**
     * Verify SMTP connection
     */
    verifyConnection(): Promise<boolean>;
    /**
     * Helper delay function
     */
    private delay;
}
export declare const emailService: EmailService;
export {};
//# sourceMappingURL=email.service.d.ts.map