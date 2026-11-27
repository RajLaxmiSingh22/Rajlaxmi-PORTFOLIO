import nodemailer from "nodemailer";

const recipient = "rajlaxmi.rm2@gmail.com";
const subjects = new Set([
  "Job opportunity",
  "Freelance project",
  "Collaboration",
  "Just saying hi"
]);

export async function handleContact(payload, {
  env = process.env,
  sendMail
} = {}) {
  const { name, email, subject, message, company_site } = payload || {};

  if (typeof company_site === "string" && company_site.trim()) {
    return { status: 200, body: { success: true } };
  }

  if (
    typeof name !== "string" || !name.trim() || name.trim().length > 100 ||
    typeof email !== "string" || email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    typeof message !== "string" || message.trim().length < 20 ||
    message.trim().length > 10000 ||
    (subject !== undefined && !subjects.has(subject))
  ) {
    return { status: 400, body: { success: false, error: "Invalid form data" } };
  }

  if (!env.SMTP_USER || !env.SMTP_PASSWORD) {
    return { status: 503, body: { success: false, error: "Mail server is not configured" } };
  }

  const mail = {
    from: env.EMAIL_FROM || env.SMTP_USER,
    to: recipient,
    replyTo: email.trim(),
    subject: `[Portfolio] ${subject || "Just saying hi"}`,
    text: `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
  };

  try {
    if (sendMail) {
      await sendMail(mail);
    } else {
      const port = Number(env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD }
      });
      await transporter.sendMail(mail);
    }
    return { status: 200, body: { success: true } };
  } catch (error) {
    console.error("Contact mail failed:", error.message);
    return { status: 502, body: { success: false, error: "Could not send email" } };
  }
}
