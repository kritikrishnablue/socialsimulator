"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
// Import routes
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const campaign_routes_1 = __importDefault(require("./routes/campaign.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const template_routes_1 = __importDefault(require("./routes/template.routes"));
const analytics_routes_1 = __importDefault(require("./routes/analytics.routes"));
const training_routes_1 = __importDefault(require("./routes/training.routes"));
const tracking_routes_1 = __importDefault(require("./routes/tracking.routes"));
const landing_routes_1 = __importDefault(require("./routes/landing.routes"));
const seed_routes_1 = __importDefault(require("./routes/seed.routes"));
// Import middleware
const error_middleware_1 = require("./middleware/error.middleware");
const logger_middleware_1 = require("./middleware/logger.middleware");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Security middleware
app.use((0, helmet_1.default)());
// CORS configuration
app.use((0, cors_1.default)({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3000'
    ],
    credentials: true,
}));
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
    message: 'Too many requests from this IP, please try again later.',
});
app.use('/api/', limiter);
// Body parsing middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Request logging
app.use(logger_middleware_1.requestLogger);
// Health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
    });
});
// Root endpoint
app.get('/', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Social Awareness Phishing Simulation Platform API',
        version: process.env.API_VERSION || 'v1',
        endpoints: {
            health: '/health',
            api: `/api/${process.env.API_VERSION || 'v1'}`,
        },
    });
});
// API Routes
const API_VERSION = process.env.API_VERSION || 'v1';
app.use(`/api/${API_VERSION}/auth`, auth_routes_1.default);
app.use(`/api/${API_VERSION}/campaigns`, campaign_routes_1.default);
app.use(`/api/${API_VERSION}/users`, user_routes_1.default);
app.use(`/api/${API_VERSION}/templates`, template_routes_1.default);
app.use(`/api/${API_VERSION}/analytics`, analytics_routes_1.default);
app.use(`/api/${API_VERSION}/training`, training_routes_1.default);
app.use(`/api/${API_VERSION}/seed`, seed_routes_1.default);
// Tracking routes (no version prefix for cleaner URLs)
app.use('/api/track', tracking_routes_1.default);
// Landing page routes (no API prefix)
app.use('/landing', landing_routes_1.default);
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.originalUrl} not found`,
    });
});
// Error handling middleware (must be last)
app.use(error_middleware_1.errorHandler);
// Start server
app.listen(PORT, async () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📡 Environment: ${process.env.NODE_ENV}`);
    console.log(`🔗 API Base URL: http://localhost:${PORT}/api/${API_VERSION}`);
    // Initialize services
    try {
        const { emailService } = await Promise.resolve().then(() => __importStar(require('./services/email.service')));
        // Verify email connection
        await emailService.verifyConnection();
        console.log('✅ All services initialized');
    }
    catch (error) {
        console.error('⚠️  Service initialization warning:', error);
    }
});
exports.default = app;
//# sourceMappingURL=index.js.map