import { Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { AppError } from '../middleware/error.middleware';

const prisma = new PrismaClient();

export const getAllTemplates = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { category, difficulty, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { isActive: true };
    if (category) where.category = category;
    if (difficulty) where.difficulty = difficulty;

    const [templates, total] = await Promise.all([
      prisma.phishingTemplate.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
      }),
      prisma.phishingTemplate.count({ where }),
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        templates,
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

export const getTemplateById = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const template = await prisma.phishingTemplate.findUnique({
      where: { id },
    });

    if (!template) {
      throw new AppError('Template not found', 404);
    }

    res.status(200).json({
      status: 'success',
      data: { template },
    });
  } catch (error) {
    next(error);
  }
};

export const createTemplate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const {
      name,
      description,
      category,
      difficulty,
      subject,
      emailBody,
      landingPageHtml,
      indicators,
    } = req.body;

    const template = await prisma.phishingTemplate.create({
      data: {
        name,
        description,
        category,
        difficulty,
        subject,
        emailBody,
        landingPageHtml,
        indicators,
      },
    });

    res.status(201).json({
      status: 'success',
      message: 'Template created successfully',
      data: { template },
    });
  } catch (error) {
    next(error);
  }
};

export const updateTemplate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const template = await prisma.phishingTemplate.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json({
      status: 'success',
      message: 'Template updated successfully',
      data: { template },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTemplate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Soft delete by setting isActive to false
    const template = await prisma.phishingTemplate.update({
      where: { id },
      data: { isActive: false },
    });

    res.status(200).json({
      status: 'success',
      message: 'Template deleted successfully',
      data: { template },
    });
  } catch (error) {
    next(error);
  }
};

