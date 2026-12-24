import nodemailer from "nodemailer";

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });

const getSmtpUser = () => process.env.SMTP_USER || process.env.EMAIL_USER;

const createTransporter = () => {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    MAIL_TO,
  } = process.env;
  const SMTP_USER = getSmtpUser();
  const SMTP_PASS = process.env.SMTP_PASS || process.env.EMAIL_PASSWORD;

  if (!SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    throw new Error(
      "An email account and MAIL_TO must be configured.",
    );
  }

  const auth = {
    user: SMTP_USER,
    pass: SMTP_PASS,
  };

  if (!SMTP_HOST) {
    return nodemailer.createTransport({
      service: "gmail",
      auth,
    });
  }

  const port = Number(SMTP_PORT) || 587;
  const secure = SMTP_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure,
    auth,
  });
};

export const sendEnquiryEmails = async (contact) => {
  const transporter = createTransporter();
  const from = process.env.MAIL_FROM || getSmtpUser();
  const name = escapeHtml(contact.name);
  const service = escapeHtml(contact.service);
  const course = escapeHtml(contact.interestedCourse || "Not specified");
  const email = escapeHtml(contact.email);
  const phone = escapeHtml(contact.phone);
  const message = escapeHtml(contact.message).replace(/\r?\n/g, "<br>");
  const source = escapeHtml(contact.source);
  const replySubject = encodeURIComponent("Re: Your Zenvix enquiry");
  const adminHtml = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          @media only screen and (max-width: 600px) {
            .email-shell { width: 100% !important; }
            .email-gutter { padding: 18px 12px !important; }
            .email-card { padding: 22px 18px !important; }
            .detail-label { width: 96px !important; }
          }
        </style>
      </head>
      <body style="margin:0;padding:0;background-color:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
          New enquiry from ${name} — ${service}
        </div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#f1f5f9;">
          <tr>
            <td class="email-gutter" align="center" style="padding:36px 16px;">
              <table class="email-shell" role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
                <tr>
                  <td bgcolor="#0f766e" style="padding:24px 30px;background-color:#0f766e;border-radius:14px 14px 0 0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="font-size:13px;font-weight:bold;letter-spacing:1.6px;color:#ffffff;text-transform:uppercase;">
                          Zenvix Solution
                        </td>
                        <td align="right" style="font-size:11px;font-weight:bold;letter-spacing:1px;color:#ccfbf1;text-transform:uppercase;">
                          New lead
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding-top:18px;font-size:25px;line-height:1.25;font-weight:bold;color:#ffffff;">
                          A new enquiry has arrived
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding-top:6px;font-size:14px;line-height:1.5;color:#d1fae5;">
                          A prospective learner would like to hear from your team.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td class="email-card" style="padding:30px;background-color:#ffffff;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 14px 14px;">
                    <p style="margin:0 0 7px;font-size:11px;font-weight:bold;letter-spacing:1.2px;color:#0f766e;text-transform:uppercase;">
                      Contact
                    </p>
                    <h1 style="margin:0 0 8px;font-size:25px;line-height:1.25;color:#0f172a;overflow-wrap:anywhere;word-break:break-word;">
                      ${name}
                    </h1>
                    <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#64748b;">
                      Review the details below and reply directly to this email to respond.
                    </p>

                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border:1px solid #dbeafe;border-radius:10px;background-color:#f8fafc;">
                      <tr>
                        <td class="detail-label" width="120" style="width:120px;padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:bold;letter-spacing:.3px;color:#64748b;text-transform:uppercase;">Email</td>
                        <td style="padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.5;overflow-wrap:anywhere;word-break:break-word;">
                          <a href="mailto:${email}" style="font-weight:bold;color:#0f766e;text-decoration:underline;">${email}</a>
                        </td>
                      </tr>
                      <tr>
                        <td class="detail-label" width="120" style="width:120px;padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:bold;letter-spacing:.3px;color:#64748b;text-transform:uppercase;">Phone</td>
                        <td style="padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.5;color:#0f172a;">${phone}</td>
                      </tr>
                      <tr>
                        <td class="detail-label" width="120" style="width:120px;padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:bold;letter-spacing:.3px;color:#64748b;text-transform:uppercase;">Service</td>
                        <td style="padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.5;font-weight:bold;color:#1d4ed8;">${service}</td>
                      </tr>
                      <tr>
                        <td class="detail-label" width="120" style="width:120px;padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:bold;letter-spacing:.3px;color:#64748b;text-transform:uppercase;">Program</td>
                        <td style="padding:13px 14px;border-bottom:1px solid #e2e8f0;font-size:14px;line-height:1.5;font-weight:bold;color:#7c3aed;">${course}</td>
                      </tr>
                      <tr>
                        <td class="detail-label" width="120" style="width:120px;padding:13px 14px;font-size:12px;font-weight:bold;letter-spacing:.3px;color:#64748b;text-transform:uppercase;">Source</td>
                        <td style="padding:13px 14px;font-size:14px;line-height:1.5;color:#0f172a;">
                          <span style="display:inline-block;padding:4px 9px;border-radius:999px;background-color:#ccfbf1;font-size:12px;font-weight:bold;color:#115e59;">${source}</span>
                        </td>
                      </tr>
                    </table>

                    <h2 style="margin:26px 0 10px;font-size:15px;color:#0f172a;">Message from ${name}</h2>
                    <div style="padding:18px;background-color:#f0fdfa;border:1px solid #ccfbf1;border-left:4px solid #14b8a6;border-radius:8px;font-size:14px;line-height:1.75;color:#334155;overflow-wrap:anywhere;word-break:break-word;">
                      ${message}
                    </div>

                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
                      <tr>
                        <td align="center" bgcolor="#0f172a" style="border-radius:8px;">
                          <a href="mailto:${email}?subject=${replySubject}" style="display:inline-block;padding:13px 22px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;">
                            Reply to enquiry
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 8px 0;font-size:12px;line-height:1.6;color:#64748b;text-align:center;">
                    Sent from the Zenvix Solution website contact form.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;

  const deliveries = await Promise.allSettled([
    transporter.sendMail({
      from,
      to: contact.email,
      subject: "Thanks for contacting Zenvix Solution",
      text: `Hello ${contact.name},\n\nThank you for contacting Zenvix Solution. Our team will review your enquiry and get back to you soon.\n\nService: ${contact.service}\nProgram: ${contact.interestedCourse || "Not specified"}\n\nZenvix Solution`,
      html: `<p>Hello ${name},</p><p>Thank you for contacting Zenvix Solution. Our team will review your enquiry and get back to you soon.</p><p><strong>Service:</strong> ${service}<br><strong>Program:</strong> ${course}</p><p>Zenvix Solution</p>`,
    }),
    transporter.sendMail({
      from,
      to: process.env.MAIL_TO,
      replyTo: contact.email,
      subject: `New Zenvix enquiry from ${contact.name}`,
      text: `New enquiry\n\nName: ${contact.name}\nEmail: ${contact.email}\nPhone: ${contact.phone}\nService: ${contact.service}\nProgram: ${contact.interestedCourse || "Not specified"}\nSource: ${contact.source}\n\nMessage:\n${contact.message}\n\nReply to this enquiry by replying to this email.`,
      html: adminHtml,
    }),
  ]);

  const deliveryLabels = ["Customer confirmation", "Admin notification"];
  deliveries.forEach((delivery, index) => {
    if (delivery.status === "rejected") {
      const error =
        delivery.reason instanceof Error
          ? delivery.reason.message
          : String(delivery.reason);
      console.error(`${deliveryLabels[index]} email could not be sent:`, error);
    }
  });

  return {
    customerSent: deliveries[0].status === "fulfilled",
    adminSent: deliveries[1].status === "fulfilled",
  };
};
