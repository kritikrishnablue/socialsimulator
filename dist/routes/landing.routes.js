"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const campaign_service_1 = require("../services/campaign.service");
const landingPages_service_1 = require("../services/landingPages.service");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
/**
 * Display landing page for phishing simulation
 * GET /landing/:campaignId/:userId
 */
router.get('/:campaignId/:userId', async (req, res) => {
    try {
        const { campaignId, userId } = req.params;
        const { type = 'office365Login' } = req.query;
        // Get campaign and template details
        const campaign = await prisma.campaign.findUnique({
            where: { id: campaignId },
            include: {
                template: true,
            },
        });
        if (!campaign) {
            return res.status(404).send('Campaign not found');
        }
        // Use realistic landing page template
        const landingPageHtml = (0, landingPages_service_1.getLandingPage)(type);
        // Send the landing page
        res.send(landingPageHtml);
    }
    catch (error) {
        console.error('Error serving landing page:', error);
        res.status(500).send('Error loading page');
    }
});
/**
 * Track page view on landing page
 * POST /landing/:campaignId/:userId/view
 */
router.post('/:campaignId/:userId/view', async (req, res) => {
    try {
        const { campaignId, userId } = req.params;
        // Create page view event
        await prisma.event.create({
            data: {
                campaignId,
                userId,
                eventType: 'LINK_CLICKED',
                timestamp: new Date(),
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: {
                    action: 'page_view',
                },
            },
        });
        console.log(`👁️  Landing page viewed: Campaign ${campaignId}, User ${userId}`);
        res.json({ status: 'success' });
    }
    catch (error) {
        console.error('Error tracking page view:', error);
        res.status(500).json({ error: 'Tracking error' });
    }
});
/**
 * Track click interactions on landing page
 * POST /landing/:campaignId/:userId/click
 */
router.post('/:campaignId/:userId/click', async (req, res) => {
    try {
        const { campaignId, userId } = req.params;
        const { element } = req.body;
        // Create click event
        await prisma.event.create({
            data: {
                campaignId,
                userId,
                eventType: 'LINK_CLICKED',
                timestamp: new Date(),
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: {
                    action: 'element_click',
                    element,
                },
            },
        });
        console.log(`🖱️  Element clicked on landing page: ${element}`);
        res.json({ status: 'success' });
    }
    catch (error) {
        console.error('Error tracking click:', error);
        res.status(500).json({ error: 'Tracking error' });
    }
});
/**
 * Handle form submission on landing page
 * POST /landing/:campaignId/:userId/submit
 * NOTE: NO ACTUAL CREDENTIALS ARE STORED - only metadata for training purposes
 */
router.post('/:campaignId/:userId/submit', async (req, res) => {
    try {
        const { campaignId, userId } = req.params;
        const formData = req.body;
        // IMPORTANT: We do NOT store actual credentials
        // Only store metadata about the interaction (lengths, patterns, etc.)
        const sanitizedMetadata = {
            action: formData.action,
            // Store only lengths and patterns, NOT actual values
            emailLength: formData.emailLength,
            passwordLength: formData.passwordLength,
            hasUppercase: formData.hasUppercase,
            hasNumber: formData.hasNumber,
            hasSpecial: formData.hasSpecial,
            department: formData.department,
            satisfaction: formData.satisfaction,
            recommend: formData.recommend,
            emailProvided: formData.emailProvided,
            keepSignedIn: formData.keepSignedIn,
            timestamp: new Date().toISOString(),
        };
        // Update campaign target
        await prisma.campaignTarget.updateMany({
            where: {
                campaignId,
                userId,
            },
            data: {
                status: 'submitted',
                submittedAt: new Date(),
            },
        });
        // Create event with sanitized metadata
        await prisma.event.create({
            data: {
                campaignId,
                userId,
                eventType: 'DATA_SUBMITTED',
                timestamp: new Date(),
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: sanitizedMetadata,
            },
        });
        // Update campaign statistics
        await campaign_service_1.campaignService.updateCampaignStats(campaignId);
        // Update user awareness score negatively (they fell for it)
        await prisma.awarenessScore.upsert({
            where: { userId },
            update: {
                phishingClicked: { increment: 1 },
                lastCalculatedAt: new Date(),
            },
            create: {
                userId,
                phishingClicked: 1,
            },
        });
        console.log(`📝 Form submitted (NO CREDENTIALS STORED): Campaign ${campaignId}, User ${userId}`);
        // Return success response
        res.json({
            status: 'success',
            message: 'Data logged for training purposes',
        });
    }
    catch (error) {
        console.error('Error handling form submission:', error);
        res.status(500).json({ error: 'Error processing submission' });
    }
});
/**
 * Display training page after form submission
 * GET /landing/:campaignId/:userId/training
 */
router.get('/:campaignId/:userId/training', async (req, res) => {
    try {
        const { campaignId, userId } = req.params;
        // Get campaign details
        const campaign = await prisma.campaign.findUnique({
            where: { id: campaignId },
            include: {
                template: true,
            },
        });
        // Get user's interactions with this campaign
        const events = await prisma.event.findMany({
            where: {
                campaignId,
                userId,
            },
            orderBy: {
                timestamp: 'asc',
            },
        });
        // Generate training page
        const trainingHtml = (0, landingPages_service_1.getTrainingPage)(campaign?.template?.category || 'general', events);
        res.send(trainingHtml);
    }
    catch (error) {
        console.error('Error serving training page:', error);
        res.status(500).send('Error loading training page');
    }
});
/**
 * Default landing page if no custom page is provided
 */
function getDefaultLandingPage() {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Security Awareness Training</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      padding: 20px;
    }
    .container {
      background: white;
      padding: 40px;
      border-radius: 15px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      max-width: 600px;
      width: 100%;
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .icon {
      font-size: 64px;
      margin-bottom: 20px;
    }
    .alert {
      background-color: #fff3cd;
      border: 2px solid #ffc107;
      color: #856404;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 25px;
    }
    .alert h2 {
      margin-top: 0;
      color: #856404;
    }
    .info {
      background-color: #e7f3ff;
      border-left: 4px solid #2196f3;
      padding: 20px;
      border-radius: 5px;
      margin-bottom: 20px;
    }
    .info h3 {
      margin-top: 0;
      color: #1976d2;
    }
    .tips {
      background-color: #d4edda;
      border-left: 4px solid #28a745;
      padding: 20px;
      border-radius: 5px;
    }
    .tips h3 {
      margin-top: 0;
      color: #155724;
    }
    ul {
      text-align: left;
      line-height: 1.8;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      color: #666;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="icon">🎯</div>
      <h1 style="color: #2c3e50; margin: 0;">Security Awareness Training</h1>
    </div>

    <div class="alert">
      <h2>⚠️ This Was a Phishing Simulation</h2>
      <p><strong>You've clicked on a simulated phishing link.</strong></p>
      <p>This was a training exercise to help you recognize phishing attempts.</p>
    </div>

    <div class="info">
      <h3>🎓 What is Phishing?</h3>
      <p>Phishing is a type of cyber attack where criminals impersonate legitimate organizations to steal sensitive information like passwords, credit card numbers, or personal data.</p>
    </div>

    <div class="tips">
      <h3>✅ How to Protect Yourself:</h3>
      <ul>
        <li><strong>Check the sender:</strong> Verify the email address carefully</li>
        <li><strong>Hover over links:</strong> See the actual URL before clicking</li>
        <li><strong>Look for urgency:</strong> Phishing emails often create false urgency</li>
        <li><strong>Verify independently:</strong> Contact the organization directly</li>
        <li><strong>Watch for poor grammar:</strong> Many phishing emails have errors</li>
        <li><strong>Be cautious with attachments:</strong> Don't open unexpected files</li>
        <li><strong>Use multi-factor authentication:</strong> Add an extra layer of security</li>
        <li><strong>Report suspicious emails:</strong> Alert your IT security team</li>
      </ul>
    </div>

    <div class="footer">
      <p><strong>Remember:</strong> When in doubt, don't click! Contact IT support for verification.</p>
      <p>This training helps protect our organization from real cyber threats.</p>
    </div>
  </div>
</body>
</html>
  `;
}
exports.default = router;
//# sourceMappingURL=landing.routes.js.map