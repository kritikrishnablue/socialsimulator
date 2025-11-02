/**
 * Landing Page Templates for Phishing Simulations
 * Each template includes realistic forms and educational reveal
 */
export declare const landingPageTemplates: {
    office365Login: {
        name: string;
        html: string;
    };
    passwordReset: {
        name: string;
        html: string;
    };
    survey: {
        name: string;
        html: string;
    };
    payrollLogin: {
        name: string;
        html: string;
    };
};
export declare function getLandingPage(type: string): string;
export declare function getTrainingPage(templateType: string, userActions: any): string;
//# sourceMappingURL=landingPages.service.d.ts.map