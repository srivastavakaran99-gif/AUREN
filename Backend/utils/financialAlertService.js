import Order from "../models/Orders.js";
import FinancialExpense from "../models/FinancialExpense.js";
import FinancialTarget from "../models/FinancialTarget.js";
import FinancialAlertLog from "../models/FinancialAlertLog.js";

import sendEmail from "./emailService.js";

// ============================================
// FINANCIAL ALERT CHECK
// ============================================

const checkFinancialAlerts = async () => {
  try {
    const target = await FinancialTarget.findOne();

    if (!target || !target.isActive || !target.notificationEmail) return;

    const profitTarget = Number(target.profitTarget || 0);
    const lossLimit = Number(target.lossLimit || 0);

    if (profitTarget <= 0 && lossLimit <= 0) return;

    const now = new Date();

    const startDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const endDate = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    const periodKey = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;

    // ============================================
    // FETCH PAID ORDERS
    // ============================================

    const orders = await Order.find({
      isPaid: true,
      paidAt: { $gte: startDate, $lt: endDate },
    }).lean();

    let totalRevenue = 0;
    let totalProductCost = 0;

    for (const order of orders) {
      for (const item of order.orderItems || []) {
        const quantity = Number(item.quantity || 0);

        totalRevenue += Number(item.price || 0) * quantity;

        totalProductCost +=
          Number(item.purchasePrice || 0) * quantity;
      }
    }

    // ============================================
    // FETCH EXPENSES
    // ============================================

    const expenses = await FinancialExpense.find({
      date: { $gte: startDate, $lt: endDate },
    }).lean();

    const totalExpenses = expenses.reduce(
      (total, expense) =>
        total + Number(expense.amount || 0),
      0
    );

    // ============================================
    // FINANCIAL CALCULATIONS
    // ============================================

    const grossProfit = totalRevenue - totalProductCost;

    const netProfit = grossProfit - totalExpenses;

    console.log("Financial Alert Check:", {
      periodKey,
      totalRevenue,
      totalProductCost,
      totalExpenses,
      netProfit,
    });

    // ============================================
    // PROFIT TARGET ALERT
    // ============================================

    if (profitTarget > 0 && netProfit >= profitTarget) {
      await sendFinancialAlert({
        alertType: "profit_target",
        periodKey,
        netProfit,
        totalRevenue,
        totalProductCost,
        totalExpenses,
        recipient: target.notificationEmail,

        subject: "AUREN | Monthly Profit Target Achieved",

        heading: "Profit Target Achieved!",

        message:
          "Congratulations! Your business has successfully achieved its monthly profit target.",

        targetLabel: "Monthly Profit Target",
        targetAmount: profitTarget,

        alertColor: "#16a34a",
        alertBackground: "#f0fdf4",
        alertTypeLabel: "PROFIT MILESTONE",
      });
    }

    // ============================================
    // LOSS LIMIT ALERT
    // ============================================

    if (lossLimit > 0 && netProfit <= -lossLimit) {
      await sendFinancialAlert({
        alertType: "loss_limit",
        periodKey,
        netProfit,
        totalRevenue,
        totalProductCost,
        totalExpenses,
        recipient: target.notificationEmail,

        subject: "AUREN | Financial Loss Limit Alert",

        heading: "Loss Limit Reached!",

        message:
          "Your business has reached its configured monthly loss limit. Please review your financial performance.",

        targetLabel: "Monthly Loss Limit",
        targetAmount: lossLimit,

        alertColor: "#dc2626",
        alertBackground: "#fef2f2",
        alertTypeLabel: "FINANCIAL WARNING",
      });
    }
  } catch (error) {
    console.error("Financial Alert Check Error:", error);
  }
};

// ============================================
// SEND FINANCIAL ALERT EMAIL
// ============================================

const sendFinancialAlert = async ({
  alertType,
  periodKey,
  netProfit,
  totalRevenue,
  totalProductCost,
  totalExpenses,
  recipient,
  subject,
  heading,
  message,
  targetLabel,
  targetAmount,
  alertColor,
  alertBackground,
  alertTypeLabel,
}) => {
  try {
    // ============================================
    // CHECK DUPLICATE ALERT
    // ============================================

    const existingAlert = await FinancialAlertLog.findOne({
      alertType,
      periodKey,
    });

    if (existingAlert) {
      console.log(
        `${alertType} alert already sent for ${periodKey}`
      );

      return;
    }

    // ============================================
    // FORMAT VALUES
    // ============================================

    const formatCurrency = (amount) => {
      return `₹${Number(amount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    };

    const formattedPeriod = new Date(
      `${periodKey}-01`
    ).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });

    // ============================================
    // EMAIL HTML TEMPLATE
    // ============================================

    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AUREN Financial Alert</title>
      </head>

      <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f5f7;
        font-family: Arial, Helvetica, sans-serif;
        color: #252525;
      ">

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="background-color: #f4f5f7; padding: 30px 12px;"
        >
          <tr>
            <td align="center">

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  max-width: 600px;
                  background-color: #ffffff;
                  border-radius: 12px;
                  overflow: hidden;
                "
              >

                <!-- HEADER -->

                <tr>
                  <td style="
                    background-color: #111827;
                    padding: 32px 25px;
                    text-align: center;
                  ">

                    <div style="
                      color: #ffffff;
                      font-size: 34px;
                      font-weight: 800;
                      letter-spacing: 7px;
                    ">
                      AUREN
                    </div>

                    <div style="
                      color: #c5c5c5;
                      font-size: 10px;
                      letter-spacing: 4px;
                      margin-top: 8px;
                    ">
                      YOUR STYLE. YOUR STORE.
                    </div>

                    <div style="
                      width: 45px;
                      height: 3px;
                      background-color: #d4af72;
                      margin: 18px auto 0;
                    "></div>

                  </td>
                </tr>

                <!-- ALERT BADGE -->

                <tr>
                  <td style="
                    padding: 35px 30px 10px;
                    text-align: center;
                  ">

                    <span style="
                      display: inline-block;
                      background-color: ${alertBackground};
                      color: ${alertColor};
                      padding: 8px 16px;
                      border-radius: 30px;
                      font-size: 10px;
                      font-weight: bold;
                      letter-spacing: 1.5px;
                    ">
                      ${alertTypeLabel}
                    </span>

                    <h1 style="
                      margin: 22px 0 12px;
                      color: #111827;
                      font-size: 25px;
                      font-weight: 700;
                    ">
                      ${heading}
                    </h1>

                    <p style="
                      margin: 0;
                      color: #6b7280;
                      font-size: 14px;
                      line-height: 1.7;
                    ">
                      ${message}
                    </p>

                  </td>
                </tr>

                <!-- NET PROFIT CARD -->

                <tr>
                  <td style="padding: 25px 30px 15px;">

                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="
                        background-color: #f9fafb;
                        border: 1px solid #e5e7eb;
                        border-radius: 10px;
                      "
                    >
                      <tr>
                        <td style="
                          padding: 25px 20px;
                          text-align: center;
                        ">

                          <p style="
                            margin: 0 0 12px;
                            color: #6b7280;
                            font-size: 12px;
                            letter-spacing: 1.5px;
                            font-weight: bold;
                          ">
                            MONTHLY NET PROFIT
                          </p>

                          <h2 style="
                            margin: 0;
                            color: ${alertColor};
                            font-size: 34px;
                            font-weight: 800;
                          ">
                            ${formatCurrency(netProfit)}
                          </h2>

                          <p style="
                            margin: 12px 0 0;
                            color: #6b7280;
                            font-size: 13px;
                          ">
                            Financial Period: ${formattedPeriod}
                          </p>

                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- FINANCIAL SUMMARY -->

                <tr>
                  <td style="padding: 15px 30px 25px;">

                    <h3 style="
                      margin: 0 0 18px;
                      color: #111827;
                      font-size: 16px;
                    ">
                      Financial Summary
                    </h3>

                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                    >

                      <tr>
                        <td style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #6b7280;
                          font-size: 13px;
                        ">
                          Total Revenue
                        </td>

                        <td align="right" style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #111827;
                          font-size: 13px;
                          font-weight: bold;
                        ">
                          ${formatCurrency(totalRevenue)}
                        </td>
                      </tr>

                      <tr>
                        <td style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #6b7280;
                          font-size: 13px;
                        ">
                          Product Cost
                        </td>

                        <td align="right" style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #111827;
                          font-size: 13px;
                        ">
                          ${formatCurrency(totalProductCost)}
                        </td>
                      </tr>

                      <tr>
                        <td style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #6b7280;
                          font-size: 13px;
                        ">
                          Total Expenses
                        </td>

                        <td align="right" style="
                          padding: 12px 0;
                          border-bottom: 1px solid #eeeeee;
                          color: #111827;
                          font-size: 13px;
                        ">
                          ${formatCurrency(totalExpenses)}
                        </td>
                      </tr>

                      <tr>
                        <td style="
                          padding: 15px 0;
                          color: #111827;
                          font-size: 13px;
                          font-weight: bold;
                        ">
                          Net Profit
                        </td>

                        <td align="right" style="
                          padding: 15px 0;
                          color: ${alertColor};
                          font-size: 15px;
                          font-weight: bold;
                        ">
                          ${formatCurrency(netProfit)}
                        </td>
                      </tr>

                    </table>

                  </td>
                </tr>

                <!-- TARGET INFORMATION -->

                <tr>
                  <td style="padding: 0 30px 30px;">

                    <table
                      width="100%"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="
                        background-color: ${alertBackground};
                        border-left: 4px solid ${alertColor};
                      "
                    >
                      <tr>
                        <td style="padding: 18px;">

                          <p style="
                            margin: 0 0 7px;
                            color: #6b7280;
                            font-size: 12px;
                          ">
                            ${targetLabel}
                          </p>

                          <p style="
                            margin: 0;
                            color: ${alertColor};
                            font-size: 20px;
                            font-weight: bold;
                          ">
                            ${formatCurrency(targetAmount)}
                          </p>

                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- FOOTER -->

                <tr>
                  <td style="
                    background-color: #111827;
                    padding: 28px 25px;
                    text-align: center;
                  ">

                    <div style="
                      color: #ffffff;
                      font-size: 23px;
                      font-weight: 800;
                      letter-spacing: 5px;
                    ">
                      AUREN
                    </div>

                    <p style="
                      margin: 10px 0;
                      color: #d4af72;
                      font-size: 10px;
                      letter-spacing: 2px;
                    ">
                      YOUR STYLE. YOUR STORE.
                    </p>

                    <div style="
                      height: 1px;
                      background-color: #374151;
                      margin: 20px 0;
                    "></div>

                    <p style="
                      margin: 0;
                      color: #d1d5db;
                      font-size: 11px;
                      line-height: 1.7;
                    ">
                      This is an automated financial notification
                      from AUREN.
                      <br>
                      Please do not reply to this email.
                    </p>

                    <p style="
                      margin: 18px 0 0;
                      color: #9ca3af;
                      font-size: 10px;
                    ">
                      &copy; ${new Date().getFullYear()} AUREN.
                      All Rights Reserved.
                    </p>

                  </td>
                </tr>

              </table>

            </td>
          </tr>
        </table>

      </body>
      </html>
    `;

    // ============================================
    // SEND EMAIL
    // ============================================

    const emailResult = await sendEmail({
      to: recipient,
      subject,
      html: emailHTML,
    });

    if (!emailResult.success) {
      console.error(
        "Financial alert email failed:",
        emailResult.error
      );

      return;
    }

    // ============================================
    // SAVE ALERT LOG
    // ============================================

    await FinancialAlertLog.create({
      alertType,
      periodKey,
      netProfit,
      recipient,
    });

    console.log(
      `${alertType} alert sent successfully.`
    );

  } catch (error) {
    if (error.code === 11000) {
      console.log(
        `${alertType} alert already processed.`
      );

      return;
    }

    console.error(
      "Financial Alert Email Error:",
      error
    );
  }
};

export default checkFinancialAlerts;