const express    = require("express");
const router     = express.Router();
const nodemailer = require("nodemailer");

// Basic validation
function validateContact({ name, email, message }) {
  const errors = [];
  if (!name || name.trim().length < 2)       errors.push("Name must be at least 2 characters.");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Valid email is required.");
  if (!message || message.trim().length < 10) errors.push("Message must be at least 10 characters.");
  if (message && message.length > 2000)        errors.push("Message must be under 2000 characters.");
  return errors;
}

// POST /api/contact
router.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body;

  const errors = validateContact({ name, email, message });
  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  // If no SMTP configured, just log and return success (useful for dev)
  if (!process.env.SMTP_USER) {
    console.log("📧 Contact form submission (no SMTP configured):", { name, email, subject, message });
    return res.json({ success: true, message: "Message received! (SMTP not configured)" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from:    `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to:      process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
      replyTo: email,
      subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ""}
        <hr/>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });

    res.json({ success: true, message: "Message sent successfully! I'll get back to you soon." });
  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ success: false, message: "Failed to send message. Please try again." });
  }
});

module.exports = router;
