import { Request, Response, NextFunction } from 'express';
export declare const register: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const login: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const logout: (_req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const refreshToken: (_req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const forgotPassword: (_req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const resetPassword: (_req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=auth.controller.d.ts.map