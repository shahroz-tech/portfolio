import nodemailer from "nodemailer";

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error("SMTP_USER and SMTP_APP_PASSWORD are required");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}
export async function sendAcknowledgement({ to, name }) {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const transporter = getTransporter();

  return transporter.sendMail({
    from,
    to,
    subject: "Acknowledgment: We've Received Your Message",
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1f2937;max-width:600px;margin:auto;padding:20px;">
        
        <h2 style="margin-bottom:12px;color:#111827;">
          Hello ${name || "there"},
        </h2>

        <p style="margin-bottom:12px;">
          Thank you for reaching out to us. This is to confirm that we have successfully received your message.
        </p>

        <p style="margin-bottom:12px;">
          Our team is currently reviewing your inquiry, and we will get back to you within 
          <strong>24 hours</strong>.
        </p>

        <p style="margin-bottom:20px;">
          If your matter is urgent, please feel free to reply directly to this email.
        </p>

        <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;" />

        <p style="margin:0;">
          Best regards,<br/>
          <strong>Muhammad Shahroz</strong><br/>
          Software Engineer
        </p>

        <p style="font-size:12px;color:#6b7280;margin-top:20px;">
          This is an automated acknowledgment email. Please do not reply unless necessary.
        </p>

      </div>
    `,
  });
}

export async function sendAdminNotification({ name, email, message }) {
  const from = process.env.MAIL_FROM || process.env.SMTP_USER;
  const to = process.env.MAIL_TO_SELF || process.env.SMTP_USER;
  const transporter = getTransporter();

  if (!to) {
    throw new Error("MAIL_TO_SELF or SMTP_USER is required");
  }

  return transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject: `New Portfolio Contact: ${name}`,
    html: `
      <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1f2937;max-width:640px;margin:auto;padding:20px;">
        <h2 style="margin-bottom:12px;color:#111827;">New feedback received</h2>
        <p style="margin-bottom:10px;"><strong>Name:</strong> ${name}</p>
        <p style="margin-bottom:10px;"><strong>Email:</strong> ${email}</p>
        <p style="margin-bottom:8px;"><strong>Message:</strong></p>
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:12px;white-space:pre-wrap;">
          ${message}
        </div>
      </div>
    `,
  });
}
