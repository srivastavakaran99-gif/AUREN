import dotenv from "dotenv";
dotenv.config();

import sendEmail from "./utils/emailService.js";

const testEmail = async () => {
  const result = await sendEmail({
    to: "srivastava.karan00@gmail.com",
    subject: "AUREN - Email Configuration Test",
    html: `
      <div style="font-family: Arial; padding: 20px;">
        <h2>AUREN Financial Alerts</h2>
        <p>Email configuration successfully tested.</p>
        <p>Your financial notification system is ready.</p>
      </div>
    `,
  });

  console.log("Test Result:", result);
};

testEmail();