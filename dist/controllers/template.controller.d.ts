import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
export declare const getAllTemplates: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const getTemplateById: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const createTemplate: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const updateTemplate: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteTemplate: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=template.controller.d.ts.map