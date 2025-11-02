import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare const getTrainingModules: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getTrainingModuleById: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const submitTrainingResult: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getUserTrainingResults: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=training.controller.d.ts.map