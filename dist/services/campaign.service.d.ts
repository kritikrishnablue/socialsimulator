declare class CampaignService {
    private scheduledCampaigns;
    constructor();
    /**
     * Initialize and schedule all pending campaigns
     */
    initializeScheduledCampaigns(): Promise<void>;
    /**
     * Schedule a campaign to run at a specific time
     */
    scheduleCampaign(campaignId: string, scheduledAt: Date): Promise<void>;
    /**
     * Cancel a scheduled campaign
     */
    cancelScheduledCampaign(campaignId: string): void;
    /**
     * Launch a campaign immediately
     */
    launchCampaign(campaignId: string): Promise<void>;
    /**
     * Stop an active campaign
     */
    stopCampaign(campaignId: string): Promise<void>;
    /**
     * Update campaign statistics
     */
    updateCampaignStats(campaignId: string): Promise<void>;
    /**
     * Convert Date to cron expression
     */
    private dateToCron;
    /**
     * Get all scheduled campaigns
     */
    getScheduledCampaigns(): string[];
}
export declare const campaignService: CampaignService;
export {};
//# sourceMappingURL=campaign.service.d.ts.map