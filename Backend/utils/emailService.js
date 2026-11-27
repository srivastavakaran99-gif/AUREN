import nodemailer from "nodemailer";

const sendEmail = async ({ to, subject, html }) => {
  try {
    const { EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env;

    if (!EMAIL_USER || !EMAIL_PASS || !EMAIL_FROM) {
      throw new Error("Email configuration missing in .env");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"AUREN Financial Alerts" <${EMAIL_FROM}>`,
      to,
      subject,
      html,
    });

    console.log("Financial Email Sent:", info.messageId);

    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error("Email Sending Error:", error);

    return {
      success: false,
      error: error.message,
    };
  }
};

export default sendEmail;