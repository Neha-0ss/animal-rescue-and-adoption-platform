const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const baseStyle = `
  font-family:'Segoe UI',Arial,sans-serif;
  max-width:600px;
  margin:0 auto;
  background:#ffffff;
`;
const headerStyle = `
  background:#1a1a1a;
  padding:32px 40px;
  text-align:center;
`;
const bodyStyle = `
  padding:36px 40px;
  border:1px solid #eeeeee;
  border-top:none;
`;
const footerStyle = `
  padding:20px 40px;
  background:#f8f8f8;
  border-top:1px solid #eee;
  text-align:center;
`;

function header() {
  return `<div style="${headerStyle}">
    <h1 style="color:#fff;font-size:24px;margin:0">🐾 PawSafe</h1>
    <p style="color:#aaa;margin:6px 0 0;font-size:13px">Animal Rescue & Adoption Platform</p>
  </div>`;
}
function footer() {
  return `<div style="${footerStyle}">
    <p style="color:#999;font-size:12px;margin:0">Made with ❤️ for animals · PawSafe</p>
  </div>`;
}

// 1. Welcome email on register
async function sendWelcomeEmail(toEmail, userName) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: '🐾 Welcome to PawSafe!',
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">Welcome, ${userName}! 🎉</h2>
        <p style="color:#555;font-size:15px;line-height:1.7;margin:0 0 20px">
          You've joined PawSafe — India's animal rescue and adoption platform.
        </p>
        <div style="background:#f8f8f8;border-radius:12px;padding:20px;margin:20px 0">
          <p style="color:#555;margin:6px 0;font-size:14px">🐶 &nbsp; Browse animals for adoption</p>
          <p style="color:#555;margin:6px 0;font-size:14px">📍 &nbsp; Report stray animals</p>
          <p style="color:#555;margin:6px 0;font-size:14px">🏠 &nbsp; Request home delivery of your pet</p>
          <p style="color:#555;margin:6px 0;font-size:14px">📦 &nbsp; Track your adoption delivery</p>
        </div>
        <a href="http://127.0.0.1:5500/frontend/index.html"
          style="display:inline-block;background:#1a1a1a;color:#fff;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600">
          Visit PawSafe →
        </a>
      </div>
      ${footer()}
    </div>`
  });
}

// 2. Adoption request received
async function sendAdoptionEmail(toEmail, adopterName, animalName, trackingId, address) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `🏠 Adoption Request Received — ${animalName} | Tracking: ${trackingId}`,
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">Hi ${adopterName}!</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          We've received your adoption request for <strong>${animalName}</strong>. 
          Our team will review it within 24 hours.
        </p>
        <div style="background:#f0fdf4;border-left:4px solid #22c55e;border-radius:8px;padding:20px;margin:20px 0">
          <p style="color:#166534;margin:0;font-weight:700;font-size:15px">✅ Request Submitted!</p>
          <p style="color:#166534;margin:8px 0 0;font-size:13px">Animal: <strong>${animalName}</strong></p>
          <p style="color:#166534;margin:4px 0 0;font-size:13px">Delivery to: <strong>${address}</strong></p>
          <p style="color:#166534;margin:4px 0 0;font-size:13px">Tracking ID: <strong>${trackingId}</strong></p>
        </div>
        <div style="background:#f8f8f8;border-radius:12px;padding:20px;margin:20px 0">
          <p style="color:#1a1a1a;font-weight:700;margin:0 0 12px">📦 Delivery Process:</p>
          <p style="color:#555;margin:6px 0;font-size:13px">1️⃣ &nbsp; Request Review (24 hrs)</p>
          <p style="color:#555;margin:6px 0;font-size:13px">2️⃣ &nbsp; Approval & Scheduling</p>
          <p style="color:#555;margin:6px 0;font-size:13px">3️⃣ &nbsp; Animal Preparation & Health Check</p>
          <p style="color:#555;margin:6px 0;font-size:13px">4️⃣ &nbsp; Home Delivery to ${address}</p>
        </div>
        <a href="http://127.0.0.1:5500/frontend/track.html?id=${trackingId}"
          style="display:inline-block;background:#1a1a1a;color:#fff;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600">
          Track Your Adoption →
        </a>
      </div>
      ${footer()}
    </div>`
  });
}

// 3. Adoption approved
async function sendApprovalEmail(toEmail, adopterName, animalName, trackingId, deliveryDate, agentName) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `🎉 Adoption APPROVED — ${animalName} is coming home!`,
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">🎉 Congratulations ${adopterName}!</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          Your adoption of <strong>${animalName}</strong> has been <strong>APPROVED!</strong> 
          Get ready to welcome your new family member!
        </p>
        <div style="background:#f0fdf4;border-left:4px solid #22c55e;border-radius:8px;padding:20px;margin:20px 0">
          <p style="color:#166534;font-weight:700;font-size:15px;margin:0">✅ Adoption Approved</p>
          <p style="color:#166534;margin:8px 0 0;font-size:13px">Expected Delivery: <strong>${deliveryDate || 'Within 2-3 days'}</strong></p>
          <p style="color:#166534;margin:4px 0 0;font-size:13px">Delivery Agent: <strong>${agentName || 'PawSafe Team'}</strong></p>
          <p style="color:#166534;margin:4px 0 0;font-size:13px">Tracking ID: <strong>${trackingId}</strong></p>
        </div>
        <div style="background:#fff7ed;border-radius:12px;padding:20px;margin:20px 0">
          <p style="color:#92400e;font-weight:700;margin:0 0 10px">📋 Please Prepare:</p>
          <p style="color:#92400e;margin:5px 0;font-size:13px">🏠 &nbsp; A comfortable space for the animal</p>
          <p style="color:#92400e;margin:5px 0;font-size:13px">🥣 &nbsp; Food and water bowls</p>
          <p style="color:#92400e;margin:5px 0;font-size:13px">🛏️ &nbsp; A cozy bed or mat</p>
          <p style="color:#92400e;margin:5px 0;font-size:13px">💊 &nbsp; Any medications if advised</p>
        </div>
        <a href="http://127.0.0.1:5500/frontend/track.html?id=${trackingId}"
          style="display:inline-block;background:#1a1a1a;color:#fff;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600">
          Track Delivery →
        </a>
      </div>
      ${footer()}
    </div>`
  });
}

// 4. Out for delivery
async function sendOutForDeliveryEmail(toEmail, adopterName, animalName, trackingId, agentName, agentPhone, address) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `🚗 ${animalName} is On The Way to Your Home!`,
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">🚗 ${animalName} is on the way!</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          Your adoption delivery is out for delivery right now! Please be available at your address.
        </p>
        <div style="background:#dbeafe;border-left:4px solid #3b82f6;border-radius:8px;padding:20px;margin:20px 0">
          <p style="color:#1e40af;font-weight:700;font-size:15px;margin:0">🚗 Out For Delivery</p>
          <p style="color:#1e40af;margin:8px 0 0;font-size:13px">Delivering to: <strong>${address}</strong></p>
          <p style="color:#1e40af;margin:4px 0 0;font-size:13px">Delivery Agent: <strong>${agentName || 'PawSafe Team'}</strong></p>
          <p style="color:#1e40af;margin:4px 0 0;font-size:13px">Agent Phone: <strong>${agentPhone || 'Will call you'}</strong></p>
          <p style="color:#1e40af;margin:4px 0 0;font-size:13px">Tracking ID: <strong>${trackingId}</strong></p>
        </div>
        <p style="color:#555;font-size:14px">⏰ Expected arrival: <strong>Within the next few hours</strong></p>
        <p style="color:#555;font-size:14px">📞 The agent will call you 30 minutes before arrival.</p>
      </div>
      ${footer()}
    </div>`
  });
}

// 5. Delivered
async function sendDeliveredEmail(toEmail, adopterName, animalName, trackingId) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `🏠 ${animalName} has arrived at their forever home!`,
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">🏠 Welcome home, ${animalName}!</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          ${animalName} has been successfully delivered to your home. 
          Thank you ${adopterName} for giving them a loving forever home! 💕
        </p>
        <div style="background:#f0fdf4;border-left:4px solid #22c55e;border-radius:8px;padding:20px;margin:20px 0">
          <p style="color:#166534;font-weight:700;font-size:15px;margin:0">✅ Delivery Complete!</p>
          <p style="color:#166534;margin:8px 0 0;font-size:13px">Tracking ID: <strong>${trackingId}</strong></p>
        </div>
        <div style="background:#f8f8f8;border-radius:12px;padding:20px;margin:20px 0">
          <p style="color:#1a1a1a;font-weight:700;margin:0 0 10px">🐾 Care Tips:</p>
          <p style="color:#555;margin:5px 0;font-size:13px">🥣 &nbsp; Feed twice a day with fresh water always available</p>
          <p style="color:#555;margin:5px 0;font-size:13px">🏥 &nbsp; Schedule a vet visit within the first week</p>
          <p style="color:#555;margin:5px 0;font-size:13px">❤️ &nbsp; Give them time to adjust to their new home</p>
          <p style="color:#555;margin:5px 0;font-size:13px">📞 &nbsp; Call us anytime if you need support</p>
        </div>
        <p style="color:#555;font-size:14px">Need help? Email us at <a href="mailto:help@pawsafe.org" style="color:#1a1a1a">help@pawsafe.org</a></p>
      </div>
      ${footer()}
    </div>`
  });
}

// 6. Rejection email
async function sendRejectionEmail(toEmail, adopterName, animalName) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `Update on your adoption request — ${animalName}`,
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;font-size:22px;margin:0 0 12px">Hi ${adopterName},</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          We're sorry to inform you that your adoption request for <strong>${animalName}</strong> 
          could not be approved at this time.
        </p>
        <div style="background:#fee2e2;border-left:4px solid #ef4444;border-radius:8px;padding:20px;margin:20px 0">
          <p style="color:#991b1b;font-weight:700;margin:0">❌ Request Not Approved</p>
          <p style="color:#991b1b;margin:8px 0 0;font-size:13px">Don't worry — there are many other animals looking for a loving home!</p>
        </div>
        <a href="http://127.0.0.1:5500/frontend/adopt.html"
          style="display:inline-block;background:#1a1a1a;color:#fff;padding:14px 32px;border-radius:50px;text-decoration:none;font-size:15px;font-weight:600">
          Browse Other Animals →
        </a>
      </div>
      ${footer()}
    </div>`
  });
}

// 7. Stray report confirmation
async function sendReportEmail(toEmail, reporterName, location) {
  await transporter.sendMail({
    from: `"PawSafe 🐾" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: '📍 Stray Animal Report Received — PawSafe',
    html: `<div style="${baseStyle}">
      ${header()}
      <div style="${bodyStyle}">
        <h2 style="color:#1a1a1a;">Thank you, ${reporterName}!</h2>
        <p style="color:#555;font-size:15px;line-height:1.7">
          Your stray animal report for <strong>${location}</strong> has been received. 
          Our rescue team will respond as soon as possible.
        </p>
        <div style="background:#fff7ed;border-left:4px solid #f97316;border-radius:8px;padding:20px;margin:24px 0">
          <p style="color:#9a3412;margin:0;font-weight:600">📍 Report Received</p>
          <p style="color:#9a3412;margin:8px 0 0;font-size:13px">Location: ${location}</p>
        </div>
      </div>
      ${footer()}
    </div>`
  });
}

module.exports = {
  sendWelcomeEmail,
  sendAdoptionEmail,
  sendApprovalEmail,
  sendOutForDeliveryEmail,
  sendDeliveredEmail,
  sendRejectionEmail,
  sendReportEmail
};