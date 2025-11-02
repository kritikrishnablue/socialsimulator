import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare const getDashboardStats: (_req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getCampaignAnalytics: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getUserAnalytics: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getDepartmentAnalytics: (_req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getAwarenessTrends: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getTopPerformers: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getAtRiskUsers: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const updateAwarenessScores: (_req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const exportCampaignData: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
//# sourceMappingURL=analytics.controller.d.ts.map