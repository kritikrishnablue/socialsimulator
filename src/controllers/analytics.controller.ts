import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { analyticsService } from '../services/analytics.service';

const prisma = new PrismaClient();

export const getDashboardStats = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await analyticsService.getOverallStats();

    res.status(200).json({
      status: 'success',
      data: { stats },
    });
  } catch (error) {
    next(error);
  }
};

export const getCampaignAnalytics = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const metrics = await analyticsService.calculateCampaignMetrics(id);

    res.status(200).json({
      status: 'success',
      data: { metrics },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserAnalytics = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const metrics = await analyticsService.getUserMetrics(id);

    res.status(200).json({
      status: 'success',
      data: { metrics },
    });
  } catch (error) {
    next(error);
  }
};

export const getDepartmentAnalytics = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const departments = await analyticsService.getAllDepartmentsMetrics();

    res.status(200).json({
      status: 'success',
      data: { departments },
    });
  } catch (error) {
    next(error);
  }
};

export const getAwarenessTrends = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { days = '30' } = req.query;
    const trends = await analyticsService.getTrendData(parseInt(days as string));

    res.status(200).json({
      status: 'success',
      data: { trends },
    });
  } catch (error) {
    next(error);
  }
};

export const getTopPerformers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { limit = '10' } = req.query;
    const performers = await analyticsService.getTopPerformers(parseInt(limit as string));

    res.status(200).json({
      status: 'success',
      data: { performers },
    });
  } catch (error) {
    next(error);
  }
};

export const getAtRiskUsers = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { limit = '10' } = req.query;
    const users = await analyticsService.getAtRiskUsers(parseInt(limit as string));

    res.status(200).json({
      status: 'success',
      data: { users },
    });
  } catch (error) {
    next(error);
  }
};

export const updateAwarenessScores = async (_req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await analyticsService.updateAllAwarenessScores();

    res.status(200).json({
      status: 'success',
      message: 'Awareness scores updated successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const exportCampaignData = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { format = 'csv' } = req.query;
    
    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: {
        targets: {
          include: {
            user: {
              select: {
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
      return res.status(404).json({
        status: 'error',
        message: 'Campaign not found',
      });
    }

    if (format === 'csv') {
      // Generate CSV
      const headers = ['Name', 'Email', 'Department', 'Status', 'Sent At', 'Opened At', 'Clicked At', 'Submitted At', 'Reported At'];
      const rows = campaign.targets.map(t => [
        `${t.user.firstName} ${t.user.lastName}`,
        t.user.email,
        t.user.department || 'N/A',
        t.status,
        t.sentAt ? t.sentAt.toISOString() : '',
        t.openedAt ? t.openedAt.toISOString() : '',
        t.clickedAt ? t.clickedAt.toISOString() : '',
        t.submittedAt ? t.submittedAt.toISOString() : '',
        t.reportedAt ? t.reportedAt.toISOString() : '',
      ]);

      const csv = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
      ].join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="campaign-${campaign.name.replace(/\s+/g, '-')}.csv"`);
      return res.send(csv);
    }
    
    return res.status(400).json({
      status: 'error',
      message: 'Unsupported format. Use format=csv',
    });
  } catch (error) {
    return next(error);
  }
};

