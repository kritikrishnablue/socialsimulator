/**
 * Default email templates for phishing simulations
 */
export declare const defaultTemplates: {
    name: string;
    description: string;
    category: string;
    difficulty: string;
    subject: string;
    landingPageType: string;
    emailBody: string;
    landingPageHtml: string;
    indicators: string[];
}[];
/**
 * Seed default templates into database
 */
export declare function seedDefaultTemplates(): Promise<void>;
//# sourceMappingURL=template.service.d.ts.map