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
Object.defineProperty(exports, "__esModule", { value: true });
exports.addCampaignTargets = exports.getCampaignTargets = exports.stopCampaign = exports.launchCampaign = exports.deleteCampaign = exports.updateCampaign = exports.createCampaign = exports.getCampaignById = exports.getAllCampaigns = void 0;
const client_1 = require("@prisma/client");
const error_middleware_1 = require("../middleware/error.middleware");
const prisma = new client_1.PrismaClient();
const getAllCampaigns = async (req, res, next) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const skip = (Number(page) - 1) * Number(limit);
        const where = status ? { status: status } : {};
        const [campaigns, total] = await Promise.all([
            prisma.campaign.findMany({
                where,
                skip,
                take: Number(limit),
                include: {
                    createdBy: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            email: true,
                        },
                    },
                    template: {
                        select: {
                            id: true,
                            name: true,
                            category: true,
                            difficulty: true,
                        },
                    },
                    statistics: true,
                },
                orderBy: { createdAt: 'desc' },
            }),
            prisma.campaign.count({ where }),
        ]);
        res.status(200).json({
            status: 'success',
            data: {
                campaigns,
                pagination: {
                    total,
                    page: Number(page),
                    limit: Number(limit),
                    totalPages: Math.ceil(total / Number(limit)),
                },
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllCampaigns = getAllCampaigns;
const getCampaignById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const campaign = await prisma.campaign.findUnique({
            where: { id },
            include: {
                createdBy: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    },
                },
                template: true,
                statistics: true,
                targets: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                firstName: true,
                                lastName: true,
                                email: true,
                                department: true,
                            },
                        },
                    },
                },
            },
        });
        if (!campaign) {
            throw new error_middleware_1.AppError('Campaign not found', 404);
        }
        res.status(200).json({
            status: 'success',
            data: { campaign },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCampaignById = getCampaignById;
const createCampaign = async (req, res, next) => {
    try {
        const { name, description, templateId, scheduledAt, senderName, senderEmail, subject, emailBody, landingPageUrl, trackOpens, trackClicks, captureData, } = req.body;
        const campaign = await prisma.campaign.create({
            data: {
                name,
                description,
                templateId,
                scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
                senderName,
                senderEmail,
                subject,
                emailBody,
                landingPageUrl,
                trackOpens,
                trackClicks,
                captureData,
                createdById: req.user.id,
                status: 'DRAFT',
            },
            include: {
                template: true,
                createdBy: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    },
                },
            },
        });
        res.status(201).json({
            status: 'success',
            message: 'Campaign created successfully',
            data: { campaign },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createCampaign = createCampaign;
const updateCampaign = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const campaign = await prisma.campaign.update({
            where: { id },
            data: updateData,
            include: {
                template: true,
                createdBy: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                    },
                },
            },
        });
        res.status(200).json({
            status: 'success',
            message: 'Campaign updated successfully',
            data: { campaign },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateCampaign = updateCampaign;
const deleteCampaign = async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.campaign.delete({
            where: { id },
        });
        res.status(200).json({
            status: 'success',
            message: 'Campaign deleted successfully',
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteCampaign = deleteCampaign;
const launchCampaign = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Import campaign service
        const { campaignService } = await Promise.resolve().then(() => __importStar(require('../services/campaign.service')));
        // Launch campaign using service
        await campaignService.launchCampaign(id);
        // Get updated campaign
        const campaign = await prisma.campaign.findUnique({
            where: { id },
            include: {
                statistics: true,
            },
        });
        res.status(200).json({
            status: 'success',
            message: 'Campaign launched successfully',
            data: { campaign },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.launchCampaign = launchCampaign;
const stopCampaign = async (req, res, next) => {
    try {
        const { id } = req.params;
        // Import campaign service
        const { campaignService } = await Promise.resolve().then(() => __importStar(require('../services/campaign.service')));
        // Stop campaign using service
        await campaignService.stopCampaign(id);
        // Get updated campaign
        const campaign = await prisma.campaign.findUnique({
            where: { id },
            include: {
                statistics: true,
            },
        });
        res.status(200).json({
            status: 'success',
            message: 'Campaign stopped successfully',
            data: { campaign },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.stopCampaign = stopCampaign;
const getCampaignTargets = async (req, res, next) => {
    try {
        const { id } = req.params;
        const targets = await prisma.campaignTarget.findMany({
            where: { campaignId: id },
            include: {
                user: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        department: true,
                        position: true,
                    },
                },
            },
        });
        res.status(200).json({
            status: 'success',
            data: { targets },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getCampaignTargets = getCampaignTargets;
const addCampaignTargets = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { userIds } = req.body;
        const targets = await Promise.all(userIds.map((userId) => prisma.campaignTarget.create({
            data: {
                campaignId: id,
                userId,
            },
        })));
        res.status(201).json({
            status: 'success',
            message: 'Targets added successfully',
            data: { targets },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.addCampaignTargets = addCampaignTargets;
//# sourceMappingURL=campaign.controller.js.map