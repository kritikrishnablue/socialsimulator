"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultTemplates = void 0;
exports.seedDefaultTemplates = seedDefaultTemplates;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/**
 * Default email templates for phishing simulations
 */
exports.defaultTemplates = [
    {
        name: 'Password Reset Request',
        description: 'Simulates a password reset email from IT department',
        category: 'IT Support',
        difficulty: 'BEGINNER',
        subject: 'Reset Your Password - Action Required',
        landingPageType: 'passwordReset', // Links to password reset landing page
        emailBody: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px;">
    <h2 style="color: #2c3e50; margin-top: 0;">Password Reset Request</h2>
    <p>Hello {{firstName}},</p>
    <p>We received a request to reset your password for your account associated with {{email}}.</p>
    <p>To reset your password, please click the button below:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://password-reset.example.com/reset" style="background-color: #007bff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
    </div>
    <p style="color: #e74c3c; font-weight: bold;">⚠️ This link will expire in 24 hours.</p>
    <p>If you did not request this password reset, please ignore this email or contact IT support immediately.</p>
    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
    <p style="font-size: 12px; color: #777;">
      IT Support Team<br>
      Company Name<br>
      support@company.com
    </p>
  </div>
</body>
</html>`,
        landingPageHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 500px; width: 90%; }
    .warning { background-color: #fff3cd; border: 1px solid #ffc107; color: #856404; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
    .warning h2 { margin-top: 0; color: #856404; }
    .info { background-color: #d1ecf1; border: 1px solid #0c5460; color: #0c5460; padding: 15px; border-radius: 5px; }
    ul { text-align: left; }
  </style>
</head>
<body>
  <div class="container">
    <div class="warning">
      <h2>⚠️ This Was a Phishing Simulation</h2>
      <p><strong>You clicked on a simulated phishing link.</strong></p>
    </div>
    <div class="info">
      <h3>🎓 What You Should Have Noticed:</h3>
      <ul>
        <li>Unexpected password reset request</li>
        <li>Suspicious sender email address</li>
        <li>Urgent language creating pressure</li>
        <li>Generic greeting instead of personal</li>
        <li>Suspicious link URL on hover</li>
      </ul>
      <h3>✅ What To Do Next Time:</h3>
      <ul>
        <li>Verify the sender's email address</li>
        <li>Hover over links before clicking</li>
        <li>Contact IT if you're unsure</li>
        <li>Use the official company portal for password resets</li>
      </ul>
      <p><strong>Remember:</strong> IT will never ask for your password via email!</p>
    </div>
  </div>
</body>
</html>`,
        indicators: [
            'Unexpected password reset request',
            'Urgent or threatening language',
            'Suspicious link URLs',
            'Generic greeting',
            'Requests for personal information',
        ],
    },
    {
        name: 'Invoice Payment Request',
        description: 'Simulates an urgent invoice payment request',
        category: 'Financial',
        difficulty: 'INTERMEDIATE',
        subject: 'URGENT: Invoice #INV-2024-{{email}} - Payment Overdue',
        landingPageType: 'payrollLogin', // Links to payroll/financial portal
        emailBody: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #fff; border: 2px solid #e74c3c; padding: 20px; border-radius: 5px;">
    <div style="background-color: #e74c3c; color: white; padding: 10px; margin: -20px -20px 20px -20px; border-radius: 3px 3px 0 0;">
      <h2 style="margin: 0;">⚠️ PAYMENT OVERDUE NOTICE</h2>
    </div>
    <p>Dear {{fullName}},</p>
    <p><strong>This is a final notice regarding your overdue invoice.</strong></p>
    <div style="background-color: #f8f9fa; padding: 15px; border-left: 4px solid #e74c3c; margin: 20px 0;">
      <p style="margin: 0;"><strong>Invoice Number:</strong> INV-2024-{{email}}</p>
      <p style="margin: 5px 0;"><strong>Amount Due:</strong> $2,847.50</p>
      <p style="margin: 5px 0;"><strong>Due Date:</strong> 15 days ago</p>
      <p style="margin: 5px 0;"><strong>Late Fee:</strong> $150.00</p>
    </div>
    <p style="color: #e74c3c; font-weight: bold;">Your account will be suspended within 24 hours if payment is not received.</p>
    <p>To avoid service interruption and additional fees, please process payment immediately:</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://payment-portal.example.com/pay" style="background-color: #e74c3c; color: white; padding: 15px 40px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">PAY NOW</a>
    </div>
    <p style="font-size: 12px; color: #777;">
      Accounts Department<br>
      accounts@company-billing.com<br>
      If you have already paid, please disregard this notice.
    </p>
  </div>
</body>
</html>`,
        landingPageHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Security Awareness</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 500px; width: 90%; }
    .danger { background-color: #f8d7da; border: 1px solid #dc3545; color: #721c24; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
    .danger h2 { margin-top: 0; color: #721c24; }
    .tips { background-color: #d4edda; border: 1px solid #28a745; color: #155724; padding: 15px; border-radius: 5px; }
    ul { text-align: left; }
  </style>
</head>
<body>
  <div class="container">
    <div class="danger">
      <h2>🚨 Phishing Simulation Alert</h2>
      <p><strong>This was a simulated financial phishing attack.</strong></p>
      <p>Never click on payment links in unexpected emails!</p>
    </div>
    <div class="tips">
      <h3>🎓 Red Flags You Missed:</h3>
      <ul>
        <li>Urgent, threatening language</li>
        <li>Unexpected invoice notification</li>
        <li>Pressure to act immediately</li>
        <li>Suspicious sender domain</li>
        <li>Request to click external payment link</li>
      </ul>
      <h3>✅ Best Practices:</h3>
      <ul>
        <li>Verify invoices through official channels</li>
        <li>Contact finance department directly</li>
        <li>Never pay invoices via email links</li>
        <li>Check sender email carefully</li>
        <li>Report suspicious emails to IT</li>
      </ul>
    </div>
  </div>
</body>
</html>`,
        indicators: [
            'Urgent payment demands',
            'Threats of service suspension',
            'Unexpected invoice notifications',
            'Suspicious payment links',
            'High-pressure tactics',
        ],
    },
    {
        name: 'HR Policy Update',
        description: 'Simulates an HR policy update notification',
        category: 'HR',
        difficulty: 'BEGINNER',
        subject: 'Important: Updated Employee Handbook - Review Required',
        landingPageType: 'survey', // Links to employee survey page
        emailBody: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #fff; padding: 20px; border-radius: 5px; border: 1px solid #ddd;">
    <div style="text-align: center; margin-bottom: 20px;">
      <h2 style="color: #2c3e50; margin: 0;">Human Resources Department</h2>
      <p style="color: #777; margin: 5px 0;">Employee Policy Update</p>
    </div>
    <p>Hello {{firstName}},</p>
    <p>The HR department has updated the Employee Handbook with new policies effective immediately.</p>
    <div style="background-color: #e3f2fd; padding: 15px; border-left: 4px solid #2196f3; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #1976d2;">Updates Include:</h3>
      <ul style="margin: 10px 0;">
        <li>Remote work policy changes</li>
        <li>Updated vacation accrual rates</li>
        <li>New code of conduct guidelines</li>
        <li>Benefits enrollment updates</li>
      </ul>
    </div>
    <p><strong>Action Required:</strong> All employees must review and acknowledge the updated handbook by end of week.</p>
    <div style="text-align: center; margin: 30px 0;">
      <a href="https://hr-portal.example.com/handbook" style="background-color: #2196f3; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Review Handbook</a>
    </div>
    <p style="font-size: 12px; color: #777;">
      HR Department<br>
      Human Resources Team<br>
      hr@company.com
    </p>
  </div>
</body>
</html>`,
        landingPageHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Training Opportunity</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 500px; width: 90%; }
    .info { background-color: #cfe2ff; border: 1px solid #0d6efd; color: #084298; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
    .info h2 { margin-top: 0; color: #084298; }
    .learn { background-color: #e7f3ff; padding: 15px; border-radius: 5px; }
    ul { text-align: left; }
  </style>
</head>
<body>
  <div class="container">
    <div class="info">
      <h2>📧 Phishing Simulation</h2>
      <p><strong>This was a test - you clicked a simulated phishing link.</strong></p>
      <p>HR-themed phishing is very common!</p>
    </div>
    <div class="learn">
      <h3>🎓 What to Watch For:</h3>
      <ul>
        <li>Unexpected HR policy updates</li>
        <li>Requests to click external links</li>
        <li>Vague or generic content</li>
        <li>Urgent action requirements</li>
        <li>Sender address not from official domain</li>
      </ul>
      <h3>✅ Safe Practices:</h3>
      <ul>
        <li>Access HR portal directly, not via email</li>
        <li>Verify with HR before taking action</li>
        <li>Check sender email domain</li>
        <li>Be suspicious of urgent requests</li>
        <li>Report suspicious emails</li>
      </ul>
    </div>
  </div>
</body>
</html>`,
        indicators: [
            'Unexpected policy updates',
            'Urgent action required',
            'External links to HR systems',
            'Generic employee communications',
            'Requests for immediate action',
        ],
    },
    {
        name: 'CEO Urgent Request',
        description: 'Simulates an urgent request from company executive (CEO fraud)',
        category: 'Executive',
        difficulty: 'ADVANCED',
        subject: 'Re: Confidential - Need Your Help ASAP',
        landingPageType: 'office365Login', // Links to Office 365 style login
        emailBody: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0;">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #fff; padding: 15px;">
    <p>{{firstName}},</p>
    <p>I'm in meetings all day but need your help with something urgent.</p>
    <p>Can you handle a confidential wire transfer for a pending acquisition? I need this done quickly and quietly - the board hasn't announced it yet.</p>
    <p>Please process the following:</p>
    <div style="background-color: #f8f9fa; padding: 10px; margin: 15px 0; font-family: monospace;">
      Amount: $85,000<br>
      Account: (will send separately)<br>
      Purpose: Confidential - M&A deposit
    </div>
    <p>This is time-sensitive. Please confirm you can handle this within the hour.</p>
    <p>Reply to this email or call my personal mobile if you have questions.</p>
    <p>Thanks,<br>
    <strong>John Smith</strong><br>
    <em>Chief Executive Officer</em></p>
    <p style="font-size: 11px; color: #999; margin-top: 20px;">
    Sent from my iPhone
    </p>
  </div>
</body>
</html>`,
        landingPageHtml: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Critical Security Alert</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f5f5; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
    .container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); max-width: 550px; width: 90%; }
    .critical { background-color: #f8d7da; border: 2px solid #dc3545; color: #721c24; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
    .critical h2 { margin-top: 0; color: #721c24; }
    .warning { background-color: #fff3cd; padding: 15px; border-radius: 5px; border: 1px solid #ffc107; }
    ul { text-align: left; margin: 10px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="critical">
      <h2>🚨 CRITICAL: CEO Fraud Simulation</h2>
      <p><strong>This was a highly sophisticated phishing attack!</strong></p>
      <p>You nearly fell victim to "CEO Fraud" - a common and costly attack.</p>
    </div>
    <div class="warning">
      <h3>⚠️ This Attack Used:</h3>
      <ul>
        <li><strong>Authority:</strong> Impersonating a C-level executive</li>
        <li><strong>Urgency:</strong> Time pressure to bypass normal checks</li>
        <li><strong>Confidentiality:</strong> Secret to prevent verification</li>
        <li><strong>Legitimacy:</strong> Realistic business scenario</li>
        <li><strong>Direct request:</strong> For money/wire transfer</li>
      </ul>
      <h3>✅ Critical Defense Steps:</h3>
      <ul>
        <li><strong>ALWAYS</strong> verify unusual requests through second channel</li>
        <li>Call the person directly (known number, not from email)</li>
        <li>Follow standard financial approval processes</li>
        <li>Never rush financial transactions</li>
        <li>Report suspicious requests immediately</li>
      </ul>
      <p><strong>⚠️ Real Impact:</strong> CEO fraud costs companies millions annually. Your verification could save the company!</p>
    </div>
  </div>
</body>
</html>`,
        indicators: [
            'Unusual request from executive',
            'Urgent timeline pressure',
            'Request for secrecy/confidentiality',
            'Financial transaction request',
            'Bypassing normal procedures',
            'Sent from personal email or mobile device',
        ],
    },
];
/**
 * Seed default templates into database
 */
async function seedDefaultTemplates() {
    try {
        console.log('🌱 Seeding default email templates...');
        for (const template of exports.defaultTemplates) {
            await prisma.phishingTemplate.upsert({
                where: { name: template.name },
                update: {
                    description: template.description,
                    category: template.category,
                    difficulty: template.difficulty,
                    subject: template.subject,
                    emailBody: template.emailBody,
                    landingPageHtml: template.landingPageHtml,
                    indicators: template.indicators,
                },
                create: template,
            });
        }
        console.log(`✅ Seeded ${exports.defaultTemplates.length} email templates`);
    }
    catch (error) {
        console.error('Failed to seed templates:', error);
        throw error;
    }
}
//# sourceMappingURL=template.service.js.map