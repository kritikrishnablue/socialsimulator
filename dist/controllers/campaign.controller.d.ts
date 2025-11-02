import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare const getAllCampaigns: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getCampaignById: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const createCampaign: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const updateCampaign: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteCampaign: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const launchCampaign: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const stopCampaign: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getCampaignTargets: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const addCampaignTargets: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=campaign.controller.d.ts.map