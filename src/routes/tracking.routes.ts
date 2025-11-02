import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { campaignService } from '../services/campaign.service';

const router = Router();
const prisma = new PrismaClient();

/**
 * Track email opens via tracking pixel
 * GET /api/track/open/:trackingId
 */
router.get('/open/:trackingId', async (req: Request, res: Response) => {
  try {
    const { trackingId } = req.params;
    
    // Parse trackingId: format is campaignId-userId
    const [campaignId, userId] = trackingId.split('-');

    if (!campaignId || !userId) {
      // Return transparent 1x1 pixel even on error
      return sendTrackingPixel(res);
    }

    // Check if already opened
    const target = await prisma.campaignTarget.findFirst({
      where: {
        campaignId,
        userId,
      },
    });

    if (target && !target.openedAt) {
      // Update campaign target
      await prisma.campaignTarget.updateMany({
        where: {
          campaignId,
          userId,
        },
        data: {
          status: 'opened',
          openedAt: new Date(),
        },
      });

      // Create event
      await prisma.event.create({
        data: {
          campaignId,
          userId,
          eventType: 'EMAIL_OPENED',
          timestamp: new Date(),
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
        },
      });

      // Update campaign statistics
      await campaignService.updateCampaignStats(campaignId);

      console.log(`📖 Email opened: Campaign ${campaignId}, User ${userId}`);
    }

    // Return 1x1 transparent pixel
    sendTrackingPixel(res);
  } catch (error) {
    console.error('Error tracking email open:', error);
    sendTrackingPixel(res);
  }
});

/**
 * Track link clicks and redirect
 * GET /api/track/click/:trackingId
 */
router.get('/click/:trackingId', async (req: Request, res: Response) => {
  try {
    const { trackingId } = req.params;
    const { redirect } = req.query;

    // Parse trackingId
    const [campaignId, userId] = trackingId.split('-');

    if (!campaignId || !userId) {
      return res.status(400).send('Invalid tracking ID');
    }

    // Get campaign details
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
    });

    if (!campaign) {
      return res.status(404).send('Campaign not found');
    }

    // Check if already clicked
    const target = await prisma.campaignTarget.findFirst({
      where: {
        campaignId,
        userId,
      },
    });

    if (target && !target.clickedAt) {
      // Update campaign target
      await prisma.campaignTarget.updateMany({
        where: {
          campaignId,
          userId,
        },
        data: {
          status: 'clicked',
          clickedAt: new Date(),
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
        },
      });

      // Create event
      await prisma.event.create({
        data: {
          campaignId,
          userId,
          eventType: 'LINK_CLICKED',
          timestamp: new Date(),
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
          metadata: {
            originalUrl: redirect,
          },
        },
      });

      // Update campaign statistics
      await campaignService.updateCampaignStats(campaignId);

      console.log(`🖱️  Link clicked: Campaign ${campaignId}, User ${userId}`);
    }

    // Redirect to landing page
    const landingPageUrl = campaign.landingPageUrl || `/landing/${campaignId}/${userId}`;
    res.redirect(landingPageUrl);
  } catch (error) {
    console.error('Error tracking link click:', error);
    res.status(500).send('Error processing request');
  }
});

/**
 * Report phishing email
 * POST /api/track/report/:trackingId
 */
router.post('/report/:trackingId', async (req: Request, res: Response) => {
  try {
    const { trackingId } = req.params;
    const [campaignId, userId] = trackingId.split('-');

    if (!campaignId || !userId) {
      return res.status(400).json({ error: 'Invalid tracking ID' });
    }

    // Update campaign target
    await prisma.campaignTarget.updateMany({
      where: {
        campaignId,
        userId,
      },
      data: {
        status: 'reported',
        reportedAt: new Date(),
      },
    });

    // Create event
    await prisma.event.create({
      data: {
        campaignId,
        userId,
        eventType: 'REPORTED_PHISHING',
        timestamp: new Date(),
        ipAddress: req.ip,
        userAgent: req.get('user-agent'),
      },
    });

    // Update campaign statistics
    await campaignService.updateCampaignStats(campaignId);

    // Update user awareness score positively
    await prisma.awarenessScore.upsert({
      where: { userId },
      update: {
        phishingReported: { increment: 1 },
        lastCalculatedAt: new Date(),
      },
      create: {
        userId,
        phishingReported: 1,
      },
    });

    console.log(`✅ Phishing reported: Campaign ${campaignId}, User ${userId}`);

    res.json({
      status: 'success',
      message: 'Thank you for reporting this phishing attempt!',
    });
  } catch (error) {
    console.error('Error reporting phishing:', error);
    res.status(500).json({ error: 'Error processing report' });
  }
});

/**
 * Helper function to send 1x1 transparent pixel
 */
function sendTrackingPixel(res: Response) {
  const pixel = Buffer.from(
    'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    'base64'
  );
  res.writeHead(200, {
    'Content-Type': 'image/gif',
    'Content-Length': pixel.length,
    'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  });
  res.end(pixel);
}

export default router;

