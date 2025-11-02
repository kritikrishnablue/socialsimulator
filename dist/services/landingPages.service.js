"use strict";
/**
 * Landing Page Templates for Phishing Simulations
 * Each template includes realistic forms and educational reveal
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.landingPageTemplates = void 0;
exports.getLandingPage = getLandingPage;
exports.getTrainingPage = getTrainingPage;
exports.landingPageTemplates = {
    // Office 365 Login Page
    office365Login: {
        name: 'Office 365 Login',
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sign in to your account</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f0f0f0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      background: white;
      padding: 44px;
      max-width: 440px;
      width: 100%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.2);
    }
    .logo {
      text-align: center;
      margin-bottom: 20px;
    }
    .logo-text {
      font-size: 28px;
      font-weight: 600;
      color: #5e5e5e;
    }
    h1 {
      font-size: 24px;
      font-weight: 600;
      color: #1b1b1b;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 15px;
      color: #1b1b1b;
      margin-bottom: 24px;
    }
    .form-group {
      margin-bottom: 16px;
    }
    input[type="email"],
    input[type="password"] {
      width: 100%;
      padding: 8px 12px;
      border: 1px solid #8a8886;
      font-size: 15px;
      outline: none;
      background: white;
    }
    input:focus {
      border: 1px solid #0078d4;
      border-bottom: 2px solid #0078d4;
    }
    .checkbox-group {
      margin: 20px 0;
      display: flex;
      align-items: center;
    }
    .checkbox-group input {
      margin-right: 8px;
    }
    .checkbox-group label {
      font-size: 15px;
      color: #1b1b1b;
    }
    .btn {
      width: 100%;
      padding: 12px;
      background-color: #0067b8;
      color: white;
      border: none;
      font-size: 15px;
      cursor: pointer;
      font-weight: 600;
    }
    .btn:hover {
      background-color: #005a9e;
    }
    .footer-links {
      margin-top: 20px;
      text-align: center;
    }
    .footer-links a {
      color: #0067b8;
      text-decoration: none;
      font-size: 13px;
      margin: 0 8px;
    }
    .footer-links a:hover {
      text-decoration: underline;
    }
    .error-msg {
      display: none;
      color: #e81123;
      font-size: 13px;
      margin-top: 8px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">
      <div class="logo-text">Microsoft</div>
    </div>
    <h1>Sign in</h1>
    <p class="subtitle">to continue to Office 365</p>
    
    <form id="loginForm" onsubmit="handleSubmit(event)">
      <div class="form-group">
        <input 
          type="email" 
          id="email" 
          name="email" 
          placeholder="Email, phone, or Skype"
          required
          autocomplete="off"
        />
        <div class="error-msg" id="emailError">Enter a valid email address</div>
      </div>
      
      <div class="form-group">
        <input 
          type="password" 
          id="password" 
          name="password" 
          placeholder="Password"
          required
          autocomplete="off"
        />
        <div class="error-msg" id="passwordError">Incorrect password</div>
      </div>
      
      <div class="checkbox-group">
        <input type="checkbox" id="keepSignedIn" name="keepSignedIn">
        <label for="keepSignedIn">Keep me signed in</label>
      </div>
      
      <button type="submit" class="btn">Sign in</button>
    </form>
    
    <div class="footer-links">
      <a href="#" onclick="event.preventDefault()">Can't access your account?</a>
      <a href="#" onclick="event.preventDefault()">Sign-in options</a>
    </div>
  </div>

  <script>
    // Track page view
    fetch(window.location.pathname + '/view', { method: 'POST' })
      .catch(err => console.log('Tracking error'));

    // Track clicks
    document.addEventListener('click', function(e) {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        fetch(window.location.pathname + '/click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ element: e.target.textContent })
        }).catch(err => console.log('Tracking error'));
      }
    });

    function handleSubmit(e) {
      e.preventDefault();
      
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      
      // Send interaction data (NOT actual credentials)
      fetch(window.location.pathname + '/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login_attempt',
          emailLength: email.length,
          passwordLength: password.length,
          keepSignedIn: document.getElementById('keepSignedIn').checked
        })
      }).then(() => {
        // Redirect to training page
        window.location.href = window.location.pathname + '/training';
      }).catch(err => {
        window.location.href = window.location.pathname + '/training';
      });
    }
  </script>
</body>
</html>
    `,
    },
    // Password Reset Page
    passwordReset: {
        name: 'Password Reset',
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset your password</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      background: white;
      padding: 40px;
      max-width: 480px;
      width: 100%;
      border-radius: 8px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .icon {
      width: 60px;
      height: 60px;
      background: #667eea;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
      font-size: 30px;
      color: white;
    }
    h1 {
      font-size: 24px;
      color: #2d3748;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 14px;
      color: #718096;
    }
    .alert {
      background: #fff5f5;
      border: 1px solid #fc8181;
      color: #c53030;
      padding: 12px;
      border-radius: 4px;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #2d3748;
      margin-bottom: 8px;
    }
    input {
      width: 100%;
      padding: 12px;
      border: 1px solid #cbd5e0;
      border-radius: 4px;
      font-size: 14px;
      transition: border-color 0.2s;
    }
    input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
    .password-requirements {
      font-size: 12px;
      color: #718096;
      margin-top: 8px;
    }
    .password-requirements ul {
      margin-left: 20px;
      margin-top: 4px;
    }
    .btn {
      width: 100%;
      padding: 14px;
      background: #667eea;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }
    .btn:hover {
      background: #5568d3;
    }
    .footer {
      text-align: center;
      margin-top: 24px;
      font-size: 13px;
      color: #718096;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="icon">🔒</div>
      <h1>Reset Your Password</h1>
      <p class="subtitle">Create a new secure password for your account</p>
    </div>
    
    <div class="alert">
      ⚠️ For security reasons, this link will expire in 15 minutes
    </div>
    
    <form id="resetForm" onsubmit="handleSubmit(event)">
      <div class="form-group">
        <label for="newPassword">New Password</label>
        <input 
          type="password" 
          id="newPassword" 
          name="newPassword" 
          required
          autocomplete="off"
          minlength="8"
        />
        <div class="password-requirements">
          Password must contain:
          <ul>
            <li>At least 8 characters</li>
            <li>One uppercase letter</li>
            <li>One number</li>
            <li>One special character</li>
          </ul>
        </div>
      </div>
      
      <div class="form-group">
        <label for="confirmPassword">Confirm New Password</label>
        <input 
          type="password" 
          id="confirmPassword" 
          name="confirmPassword" 
          required
          autocomplete="off"
          minlength="8"
        />
      </div>
      
      <button type="submit" class="btn">Reset Password</button>
    </form>
    
    <div class="footer">
      Need help? Contact IT Support at support@company.com
    </div>
  </div>

  <script>
    fetch(window.location.pathname + '/view', { method: 'POST' })
      .catch(err => console.log('Tracking error'));

    document.addEventListener('click', function(e) {
      if (e.target.tagName === 'BUTTON') {
        fetch(window.location.pathname + '/click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ element: e.target.textContent })
        }).catch(err => console.log('Tracking error'));
      }
    });

    function handleSubmit(e) {
      e.preventDefault();
      
      const newPassword = document.getElementById('newPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      
      if (newPassword !== confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      
      fetch(window.location.pathname + '/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'password_reset',
          passwordLength: newPassword.length,
          hasUppercase: /[A-Z]/.test(newPassword),
          hasNumber: /[0-9]/.test(newPassword),
          hasSpecial: /[!@#$%^&*]/.test(newPassword)
        })
      }).then(() => {
        window.location.href = window.location.pathname + '/training';
      }).catch(err => {
        window.location.href = window.location.pathname + '/training';
      });
    }
  </script>
</body>
</html>
    `,
    },
    // Employee Survey
    survey: {
        name: 'Employee Survey',
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Employee Satisfaction Survey 2024</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: Arial, sans-serif;
      background-color: #f5f7fa;
      padding: 20px;
    }
    .container {
      max-width: 700px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .header {
      border-bottom: 3px solid #2196f3;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    h1 {
      color: #1976d2;
      font-size: 28px;
      margin-bottom: 10px;
    }
    .subtitle {
      color: #666;
      font-size: 15px;
    }
    .progress {
      background: #e0e0e0;
      height: 6px;
      border-radius: 3px;
      margin: 20px 0;
    }
    .progress-bar {
      background: #2196f3;
      height: 6px;
      border-radius: 3px;
      width: 30%;
    }
    .form-group {
      margin-bottom: 25px;
    }
    label {
      display: block;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
      font-size: 15px;
    }
    input[type="text"],
    input[type="email"],
    select,
    textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }
    textarea {
      resize: vertical;
      min-height: 100px;
    }
    .radio-group,
    .checkbox-group {
      margin-top: 10px;
    }
    .radio-group label,
    .checkbox-group label {
      font-weight: normal;
      display: flex;
      align-items: center;
      margin-bottom: 8px;
      cursor: pointer;
    }
    .radio-group input,
    .checkbox-group input {
      margin-right: 8px;
    }
    .rating {
      display: flex;
      gap: 10px;
      margin-top: 10px;
    }
    .rating label {
      cursor: pointer;
      padding: 10px 16px;
      border: 2px solid #ddd;
      border-radius: 4px;
      transition: all 0.2s;
    }
    .rating input:checked + label {
      background: #2196f3;
      border-color: #2196f3;
      color: white;
    }
    .rating input {
      display: none;
    }
    .btn {
      background: #2196f3;
      color: white;
      padding: 14px 32px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
    }
    .btn:hover {
      background: #1976d2;
    }
    .required {
      color: #f44336;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Employee Satisfaction Survey 2024</h1>
      <p class="subtitle">Your feedback helps us improve! This survey takes about 5 minutes.</p>
    </div>
    
    <div class="progress">
      <div class="progress-bar"></div>
    </div>
    
    <form id="surveyForm" onsubmit="handleSubmit(event)">
      <div class="form-group">
        <label>Department <span class="required">*</span></label>
        <select name="department" required>
          <option value="">Select your department</option>
          <option value="engineering">Engineering</option>
          <option value="sales">Sales</option>
          <option value="marketing">Marketing</option>
          <option value="hr">Human Resources</option>
          <option value="finance">Finance</option>
          <option value="it">IT</option>
        </select>
      </div>
      
      <div class="form-group">
        <label>How satisfied are you with your current role? <span class="required">*</span></label>
        <div class="rating">
          <input type="radio" id="r1" name="satisfaction" value="1" required>
          <label for="r1">1</label>
          <input type="radio" id="r2" name="satisfaction" value="2">
          <label for="r2">2</label>
          <input type="radio" id="r3" name="satisfaction" value="3">
          <label for="r3">3</label>
          <input type="radio" id="r4" name="satisfaction" value="4">
          <label for="r4">4</label>
          <input type="radio" id="r5" name="satisfaction" value="5">
          <label for="r5">5</label>
        </div>
        <small style="color: #666;">1 = Very Dissatisfied, 5 = Very Satisfied</small>
      </div>
      
      <div class="form-group">
        <label>Email Address (for follow-up) <span class="required">*</span></label>
        <input type="email" name="email" required autocomplete="off">
      </div>
      
      <div class="form-group">
        <label>What do you like most about working here?</label>
        <textarea name="likes" placeholder="Share your thoughts..."></textarea>
      </div>
      
      <div class="form-group">
        <label>What could be improved?</label>
        <textarea name="improvements" placeholder="Your feedback is valuable..."></textarea>
      </div>
      
      <div class="form-group">
        <label>Would you recommend our company to friends? <span class="required">*</span></label>
        <div class="radio-group">
          <label>
            <input type="radio" name="recommend" value="yes" required>
            Yes, definitely
          </label>
          <label>
            <input type="radio" name="recommend" value="maybe">
            Maybe
          </label>
          <label>
            <input type="radio" name="recommend" value="no">
            No
          </label>
        </div>
      </div>
      
      <button type="submit" class="btn">Submit Survey</button>
    </form>
  </div>

  <script>
    fetch(window.location.pathname + '/view', { method: 'POST' })
      .catch(err => console.log('Tracking error'));

    function handleSubmit(e) {
      e.preventDefault();
      
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);
      
      fetch(window.location.pathname + '/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'survey_submit',
          department: data.department,
          satisfaction: data.satisfaction,
          recommend: data.recommend,
          emailProvided: !!data.email
        })
      }).then(() => {
        window.location.href = window.location.pathname + '/training';
      }).catch(err => {
        window.location.href = window.location.pathname + '/training';
      });
    }
  </script>
</body>
</html>
    `,
    },
    // Payroll Portal Login
    payrollLogin: {
        name: 'Payroll Portal',
        html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Payroll Portal - Secure Login</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Arial', sans-serif;
      background: #1a472a;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    .container {
      background: white;
      padding: 40px;
      max-width: 420px;
      width: 100%;
      border-radius: 4px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
    }
    .logo {
      font-size: 32px;
      font-weight: bold;
      color: #2e7d32;
      margin-bottom: 10px;
    }
    h1 {
      font-size: 24px;
      color: #333;
      margin-bottom: 8px;
    }
    .subtitle {
      color: #666;
      font-size: 14px;
    }
    .notice {
      background: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 12px;
      margin-bottom: 24px;
      font-size: 13px;
      color: #856404;
    }
    .form-group {
      margin-bottom: 20px;
    }
    label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #333;
      margin-bottom: 6px;
    }
    input {
      width: 100%;
      padding: 12px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 14px;
    }
    input:focus {
      outline: none;
      border-color: #2e7d32;
    }
    .btn {
      width: 100%;
      padding: 14px;
      background: #2e7d32;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn:hover {
      background: #1b5e20;
    }
    .footer {
      text-align: center;
      margin-top: 20px;
      font-size: 12px;
      color: #888;
    }
    .security-badge {
      text-align: center;
      margin-top: 20px;
      color: #666;
      font-size: 12px;
    }
    .security-badge::before {
      content: "🔒 ";
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">💰 PaySecure</div>
      <h1>Employee Payroll Portal</h1>
      <p class="subtitle">Secure access to your payroll information</p>
    </div>
    
    <div class="notice">
      📢 Important: Please review your recent payslip for accuracy. Report any discrepancies within 48 hours.
    </div>
    
    <form id="loginForm" onsubmit="handleSubmit(event)">
      <div class="form-group">
        <label for="employeeId">Employee ID</label>
        <input 
          type="text" 
          id="employeeId" 
          name="employeeId" 
          required
          placeholder="EMP-XXXXX"
          autocomplete="off"
        />
      </div>
      
      <div class="form-group">
        <label for="password">Password</label>
        <input 
          type="password" 
          id="password" 
          name="password" 
          required
          autocomplete="off"
        />
      </div>
      
      <button type="submit" class="btn">Sign In</button>
    </form>
    
    <div class="footer">
      <a href="#" onclick="event.preventDefault()">Forgot Password?</a> | 
      <a href="#" onclick="event.preventDefault()">Contact HR</a>
    </div>
    
    <div class="security-badge">
      SSL Secured Connection
    </div>
  </div>

  <script>
    fetch(window.location.pathname + '/view', { method: 'POST' })
      .catch(err => console.log('Tracking error'));

    function handleSubmit(e) {
      e.preventDefault();
      
      const employeeId = document.getElementById('employeeId').value;
      const password = document.getElementById('password').value;
      
      fetch(window.location.pathname + '/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'payroll_login',
          employeeIdLength: employeeId.length,
          passwordLength: password.length
        })
      }).then(() => {
        window.location.href = window.location.pathname + '/training';
      }).catch(err => {
        window.location.href = window.location.pathname + '/training';
      });
    }
  </script>
</body>
</html>
    `,
    },
};
function getLandingPage(type) {
    const template = exports.landingPageTemplates[type];
    return template ? template.html : exports.landingPageTemplates.office365Login.html;
}
function getTrainingPage(templateType, userActions) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Security Awareness Training</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .container {
      max-width: 800px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      overflow: hidden;
    }
    .header {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      padding: 40px;
      text-align: center;
      color: white;
    }
    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
    }
    .icon {
      font-size: 64px;
      margin-bottom: 20px;
    }
    .content {
      padding: 40px;
    }
    .alert-box {
      background: #fff3cd;
      border: 2px solid #ffc107;
      border-radius: 8px;
      padding: 24px;
      margin-bottom: 30px;
    }
    .alert-box h2 {
      color: #856404;
      font-size: 24px;
      margin-bottom: 10px;
    }
    .alert-box p {
      color: #856404;
      font-size: 16px;
      line-height: 1.6;
    }
    .section {
      margin-bottom: 30px;
    }
    .section h3 {
      color: #667eea;
      font-size: 20px;
      margin-bottom: 15px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .red-flags {
      background: #fee;
      border-left: 4px solid #dc3545;
      padding: 20px;
      border-radius: 4px;
      margin-bottom: 20px;
    }
    .red-flags ul {
      margin-left: 20px;
      line-height: 1.8;
    }
    .red-flags li {
      margin-bottom: 8px;
      color: #721c24;
    }
    .best-practices {
      background: #d4edda;
      border-left: 4px solid #28a745;
      padding: 20px;
      border-radius: 4px;
    }
    .best-practices ul {
      margin-left: 20px;
      line-height: 1.8;
    }
    .best-practices li {
      margin-bottom: 8px;
      color: #155724;
    }
    .stats {
      background: #e7f3ff;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .stats h4 {
      color: #0066cc;
      margin-bottom: 10px;
    }
    .stat-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #ccc;
    }
    .stat-item:last-child {
      border-bottom: none;
    }
    .footer {
      background: #f8f9fa;
      padding: 30px 40px;
      text-align: center;
      border-top: 2px solid #dee2e6;
    }
    .footer p {
      color: #666;
      margin-bottom: 20px;
    }
    .btn {
      display: inline-block;
      padding: 12px 30px;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      transition: background 0.3s;
    }
    .btn:hover {
      background: #5568d3;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="icon">🎯</div>
      <h1>This Was a Phishing Simulation!</h1>
      <p>You've just experienced a simulated phishing attack</p>
    </div>
    
    <div class="content">
      <div class="alert-box">
        <h2>⚠️ You Submitted Information to a Fake Page</h2>
        <p><strong>Don't worry - this was a training exercise!</strong> No real data was collected or stored. However, if this had been a real attack, your credentials could have been compromised.</p>
      </div>
      
      <div class="section">
        <h3>🚩 Red Flags You Should Have Noticed:</h3>
        <div class="red-flags">
          <ul>
            <li><strong>Unexpected Email:</strong> Did you request this action?</li>
            <li><strong>Suspicious URL:</strong> Check the address bar - is it the real domain?</li>
            <li><strong>Urgent Language:</strong> Phishing emails create false urgency</li>
            <li><strong>Generic Greeting:</strong> Legitimate emails often use your name</li>
            <li><strong>Request for Credentials:</strong> Legitimate services rarely ask for passwords via email</li>
          </ul>
        </div>
      </div>
      
      <div class="section">
        <h3>✅ How to Protect Yourself:</h3>
        <div class="best-practices">
          <ul>
            <li><strong>Verify the Sender:</strong> Check the email address carefully</li>
            <li><strong>Hover Before Clicking:</strong> See the real URL before clicking links</li>
            <li><strong>Type URLs Directly:</strong> Don't click email links for sensitive sites</li>
            <li><strong>Enable 2FA:</strong> Two-factor authentication adds extra security</li>
            <li><strong>Look for HTTPS:</strong> Secure sites use encryption</li>
            <li><strong>Report Suspicious Emails:</strong> Forward to IT security immediately</li>
            <li><strong>Think Before You Click:</strong> When in doubt, verify independently</li>
          </ul>
        </div>
      </div>
      
      <div class="section">
        <div class="stats">
          <h4>📊 Did You Know?</h4>
          <div class="stat-item">
            <span>Phishing attacks increased by</span>
            <strong>65% in 2023</strong>
          </div>
          <div class="stat-item">
            <span>Average cost of a data breach</span>
            <strong>$4.45 million</strong>
          </div>
          <div class="stat-item">
            <span>Percentage of breaches involving human element</span>
            <strong>82%</strong>
          </div>
          <div class="stat-item">
            <span>Time to identify a breach</span>
            <strong>277 days average</strong>
          </div>
        </div>
      </div>
    </div>
    
    <div class="footer">
      <p><strong>Thank you for participating in this security awareness training!</strong></p>
      <p>Your awareness is our first line of defense against cyber threats.</p>
      <a href="#" class="btn" onclick="window.close(); return false;">Close</a>
    </div>
  </div>
</body>
</html>
  `;
}
//# sourceMappingURL=landingPages.service.js.map