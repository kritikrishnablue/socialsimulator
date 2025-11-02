export interface CampaignMetrics {
    campaignId: string;
    campaignName: string;
    totalTargets: number;
    emailsSent: number;
    emailsOpened: number;
    linksClicked: number;
    dataSubmitted: number;
    phishingReported: number;
    openRate: number;
    clickRate: number;
    submitRate: number;
    reportRate: number;
    averageTimeToClick: number | null;
    averageTimeToReport: number | null;
    vulnerability: 'HIGH' | 'MEDIUM' | 'LOW';
}
export interface UserMetrics {
    userId: string;
    userName: string;
    email: string;
    department: string | null;
    totalCampaigns: number;
    emailsOpened: number;
    linksClicked: number;
    dataSubmitted: number;
    phishingReported: number;
    awarenessScore: number;
    riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
    lastCampaignDate: Date | null;
}
export interface DepartmentMetrics {
    department: string;
    employeeCount: number;
    averageAwarenessScore: number;
    totalCampaigns: number;
    totalClicked: number;
    totalReported: number;
    clickRate: number;
    reportRate: number;
    riskLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}
export interface TrendData {
    date: string;
    openRate: number;
    clickRate: number;
    reportRate: number;
    averageScore: number;
}
declare class AnalyticsService {
    /**
     * Calculate comprehensive metrics for a campaign
     */
    calculateCampaignMetrics(campaignId: string): Promise<CampaignMetrics>;
    /**
     * Calculate awareness score for a user
     * Score is based on:
     * - Reported phishing: +10 points each
     * - Trainings completed: +5 points each
     * - Links clicked: -15 points each
     * - Data submitted: -25 points each
     */
    calculateUserAwarenessScore(userId: string): Promise<number>;
    /**
     * Get comprehensive metrics for a user
     */
    getUserMetrics(userId: string): Promise<UserMetrics>;
    /**
     * Get department-level metrics
     */
    getDepartmentMetrics(department: string): Promise<DepartmentMetrics>;
    /**
     * Get all departments metrics
     */
    getAllDepartmentsMetrics(): Promise<DepartmentMetrics[]>;
    /**
     * Get trend data over time
     */
    getTrendData(days?: number): Promise<TrendData[]>;
    /**
     * Get top performers (highest awareness scores)
     */
    getTopPerformers(limit?: number): Promise<UserMetrics[]>;
    /**
     * Get at-risk users (lowest awareness scores)
     */
    getAtRiskUsers(limit?: number): Promise<UserMetrics[]>;
    /**
     * Update all awareness scores in database
     */
    updateAllAwarenessScores(): Promise<void>;
    /**
     * Get overall platform statistics
     */
    getOverallStats(): Promise<{
        totalUsers: number;
        totalCampaigns: number;
        activeCampaigns: number;
        completedCampaigns: number;
        totalEvents: number;
        averageAwarenessScore: number;
        totalClicks: number;
        totalReports: number;
        totalSubmissions: number;
        clickRate: number;
        reportRate: number;
    }>;
}
export declare const analyticsService: AnalyticsService;
export {};
//# sourceMappingURL=analytics.service.d.ts.map