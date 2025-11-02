import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const getAllCampaigns = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = status ? { status: status as any } : {};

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
  } catch (error) {
    next(error);
  }
};

export const getCampaignById = async (req: AuthRequest, res: Response, next: NextFunction) => {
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
      throw new AppError('Campaign not found', 404);
    }

    res.status(200).json({
      status: 'success',
      data: { campaign },
    });
  } catch (error) {
    next(error);
  }
};

export const createCampaign = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const {
      name,
      description,
      templateId,
      scheduledAt,
      senderName,
      senderEmail,
      subject,
      emailBody,
      landingPageUrl,
      trackOpens,
      trackClicks,
      captureData,
      recipients,
    } = req.body;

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
        createdById: req.user!.id,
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

    // Add recipients if provided
    if (recipients && recipients.length > 0) {
      // Create or find users for the email addresses
      const targetUsers = await Promise.all(
        recipients.map(async (recipient: { email: string }) => {
          // Check if user exists
          let user = await prisma.user.findUnique({
            where: { email: recipient.email },
          });

          // If user doesn't exist, create a new user
          if (!user) {
            user = await prisma.user.create({
              data: {
                email: recipient.email,
                firstName: recipient.email.split('@')[0],
                lastName: '',
                password: 'temp-password', // Temporary password
                role: 'EMPLOYEE',
              },
            });
          }

          // Create campaign target
          return prisma.campaignTarget.create({
            data: {
              campaignId: campaign.id,
              userId: user.id,
            },
          });
        })
      );
    }

    res.status(201).json({
      status: 'success',
      message: 'Campaign created successfully',
      data: { campaign },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCampaign = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { recipients, ...updateData } = req.body;

    console.log('Update campaign request:', { id, updateData, recipients });

    // Handle scheduledAt conversion
    if (updateData.scheduledAt) {
      updateData.scheduledAt = new Date(updateData.scheduledAt);
    }

    // Remove recipients from updateData to avoid database issues
    delete updateData.recipients;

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

    // Handle recipients if provided
    if (recipients && recipients.length > 0) {
      try {
        // Delete existing targets
        await prisma.campaignTarget.deleteMany({
          where: { campaignId: id },
        });

        // Create or find users for the email addresses
        const targetUsers = await Promise.all(
          recipients.map(async (recipient: { email: string }) => {
            // Check if user exists
            let user = await prisma.user.findUnique({
              where: { email: recipient.email },
            });

            // If user doesn't exist, create a new user
            if (!user) {
              user = await prisma.user.create({
                data: {
                  email: recipient.email,
                  firstName: recipient.email.split('@')[0],
                  lastName: '',
                  password: 'temp-password', // Temporary password
                  role: 'EMPLOYEE',
                },
              });
            }

            // Create campaign target
            return prisma.campaignTarget.create({
              data: {
                campaignId: id,
                userId: user.id,
              },
            });
          })
        );
      } catch (recipientError) {
        console.error('Error handling recipients:', recipientError);
        // Don't fail the entire update if recipients fail
      }
    }

    res.status(200).json({
      status: 'success',
      message: 'Campaign updated successfully',
      data: { campaign },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCampaign = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    await prisma.campaign.delete({
      where: { id },
    });

    res.status(200).json({
      status: 'success',
      message: 'Campaign deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const launchCampaign = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Import campaign service
    const { campaignService } = await import('../services/campaign.service');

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
  } catch (error) {
    next(error);
  }
};

export const stopCampaign = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Import campaign service
    const { campaignService } = await import('../services/campaign.service');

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
  } catch (error) {
    next(error);
  }
};

export const getCampaignTargets = async (req: AuthRequest, res: Response, next: NextFunction) => {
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
  } catch (error) {
    next(error);
  }
};

export const addCampaignTargets = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { userIds } = req.body;

    const targets = await Promise.all(
      userIds.map((userId: string) =>
        prisma.campaignTarget.create({
          data: {
            campaignId: id,
            userId,
          },
        })
      )
    );

    res.status(201).json({
      status: 'success',
      message: 'Targets added successfully',
      data: { targets },
    });
  } catch (error) {
    next(error);
  }
};

