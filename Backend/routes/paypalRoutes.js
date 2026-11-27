import express from "express";

const router = express.Router();

const PAYPAL_BASE_URL =
  process.env.PAYPAL_BASE_URL ||
  "https://api-m.sandbox.paypal.com";

// Get PayPal access token
const getPayPalAccessToken = async () => {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("PayPal credentials are missing in .env");
  }

  const auth = Buffer.from(
    `${clientId}:${clientSecret}`
  ).toString("base64");

  const response = await fetch(
    `${PAYPAL_BASE_URL}/v1/oauth2/token`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("PayPal token error:", data);
    throw new Error("Unable to authenticate with PayPal");
  }

  return data.access_token;
};

// Create PayPal order
router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const numericAmount = Number(amount);

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      return res.status(400).json({
        message: "A valid payment amount is required",
      });
    }

    const accessToken = await getPayPalAccessToken();

    const response = await fetch(
      `${PAYPAL_BASE_URL}/v2/checkout/orders`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          intent: "CAPTURE",
          purchase_units: [
            {
              amount: {
                currency_code: "USD",
                value: numericAmount.toFixed(2),
              },
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("PayPal create order error:", data);

      return res.status(response.status).json({
        message:
          data.message || "PayPal order creation failed",
      });
    }

    return res.status(201).json({
      orderId: data.id,
    });
  } catch (error) {
    console.error("Create PayPal order error:", error);

    return res.status(500).json({
      message: error.message || "Server error",
    });
  }
});

// Capture PayPal order after customer approval
router.post("/capture-order", async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        message: "PayPal order ID is required",
      });
    }

    const accessToken = await getPayPalAccessToken();

    const response = await fetch(
      `${PAYPAL_BASE_URL}/v2/checkout/orders/${encodeURIComponent(
        orderId
      )}/capture`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("PayPal capture error:", data);

      return res.status(response.status).json({
        message: data.message || "PayPal payment capture failed",
      });
    }

    if (data.status !== "COMPLETED") {
      return res.status(400).json({
        message: "PayPal payment has not been completed",
        status: data.status,
      });
    }

    return res.status(200).json({
      message: "PayPal payment captured successfully",
      orderId: data.id,
      status: data.status,
      paymentDetails: data,
    });
  } catch (error) {
    console.error("Capture PayPal order error:", error);

    return res.status(500).json({
      message: error.message || "Server error",
    });
  }
});

export default router;