import Product from "../models/product.js";
import Order from "../models/Orders.js";

// ============================================
// CONVERSATION STATE
// ============================================

// Stores recent order and cancellation context per user.
// Note: This is in-memory storage. Server restart clears it.

const conversations = new Map();

const CONVERSATION_TIMEOUT = 30 * 60 * 1000;

const getUserKey = (userId) => userId?.toString();

const getConversation = (userId) => {
  if (!userId) return null;

  const key = getUserKey(userId);
  const conversation = conversations.get(key);

  if (!conversation) return null;

  if (Date.now() - conversation.updatedAt > CONVERSATION_TIMEOUT) {
    conversations.delete(key);
    return null;
  }

  return conversation;
};

const updateConversation = (userId, updates) => {
  if (!userId) return;

  const key = getUserKey(userId);
  const existing = getConversation(userId) || {};

  conversations.set(key, {
    ...existing,
    ...updates,
    updatedAt: Date.now(),
  });
};

const clearCancellationState = (userId) => {
  if (!userId) return;

  const conversation = getConversation(userId);

  if (!conversation) return;

  updateConversation(userId, {
    cancellation: null,
  });
};

// ============================================
// MESSAGE NORMALIZATION
// ============================================

const normalizeMessage = (message = "") => {
  return String(message)
    .toLowerCase()
    .replace(/[.,!?*_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// ============================================
// INTENT DETECTION
// ============================================

const detectOrderId = (message) => {
  return message.match(/\b[a-fA-F0-9]{24}\b/)?.[0] || null;
};

const detectCancellationIntent = (text) => {
  return (
    /\b(cancel|cancellation|cancelled|canceled)\b/i.test(text) ||
    /\b(nahi chahiye|nhi chahiye|na chahiye|mat chahiye|chahiye nahi)\b/i.test(text) ||
    /\b(wapas karna|order hata do|nahi lena|nhi lena)\b/i.test(text) ||
    /\b(cancel karna|cancel krna|cancel karwana|cancel krwana)\b/i.test(text)
  );
};

const detectUrgentDeliveryIntent = (text) => {
  return (
    /\b(urgent|urgently|sooner|earlier|faster|hurry|expedite)\b/i.test(text) ||
    /\b(jaldi|jald|phle|pehle|pahle)\b/i.test(text) ||
    /\b(fast delivery|quick delivery|early delivery|deliver fast|fast kar do)\b/i.test(text) ||
    /\b(jaldi bhejo|jaldi chahiye|jaldi chaeye|jaldi cha[iy]e)\b/i.test(text) ||
    /\b(thoda jaldi|jald se jald|pehle bhejo|phle bhejo)\b/i.test(text) ||
    /\b(pehle mil|phle mil|jaldi mil|jaldi aa)\b/i.test(text) ||
    /\b(as soon as possible)\b/i.test(text)
  );
};

const detectOrderIntent = (text) => {
  return (
    /\b(order|orders|tracking|track|delivery|delivered|shipment|parcel|dispatch|dispatched)\b/i.test(text) ||
    /\b(mera order|meri order|mujhe order|kaha tak|kahan tak|kha tak|pahuncha|pahucha)\b/i.test(text) ||
    /\b(kab ayega|kab aayega|kab aayegi|kab aayga|kab milega|kab milegi)\b/i.test(text)
  );
};

const detectAgentIntent = (text) => {
  return (
    /\b(agent|human|live agent|customer care|customer service|customer support|support team|support executive|representative|complaint|grievance|helpdesk)\b/i.test(text) ||
    /\b(talk to someone|speak to someone|talk to agent|speak to agent|connect me|transfer me)\b/i.test(text) ||
    /\b(agent se baat|customer care se baat|support wale se|baat karwao|baat karvao|baat karni hai|insaan se baat)\b/i.test(text)
  );
};

// ============================================
// CANCELLATION CONFIRMATION
// ============================================

const isCancellationConfirmation = (text) => {
  return /^(yes|yes please|yes cancel|yes cancel my order|confirm|confirmed|cancel it|cancel my order|proceed|proceed with cancellation|haan|ha|han|ji haan|kar do|cancel kar do|haan cancel kar do|ha cancel kar do)$/i.test(
    text
  );
};

const isCancellationRejection = (text) => {
  return /^(no|no thanks|dont cancel|don't cancel|do not cancel|keep my order|stop|cancel request|nahi|nhi|mat karo|cancel mat karo|order rehne do)$/i.test(
    text
  );
};

// ============================================
// 1. PRODUCT FILTERS
// ============================================

const detectProductFilters = (message) => {
  const text = message.toLowerCase();

  const filter = {
    isPublished: true,
  };

  if (/\b(men|mens|man's|male|boy|boys)\b/.test(text)) {
    filter.gender = "Men";
  } else if (/\b(women|womens|woman|female|girl|girls)\b/.test(text)) {
    filter.gender = "Women";
  } else if (/\bunisex\b/.test(text)) {
    filter.gender = "Unisex";
  }

  const priceMatch = text.match(
    /(?:under|below|less than|within|upto|up to)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i
  );

  if (priceMatch) {
    filter.price = {
      $lte: Number(priceMatch[1]),
    };
  }

  const minimumMatch = text.match(
    /(?:above|over|more than)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i
  );

  if (minimumMatch) {
    filter.price = {
      ...(filter.price || {}),
      $gte: Number(minimumMatch[1]),
    };
  }

  if (/\b(in stock|available now|ready stock)\b/.test(text)) {
    filter.countInStock = {
      $gt: 0,
    };
  }

  return filter;
};

// ============================================
// 2. PRODUCT SEARCH KEYWORDS
// ============================================

const extractSearchKeywords = (message) => {
  const ignoredWords = [
    "show",
    "me",
    "find",
    "give",
    "some",
    "suggest",
    "recommend",
    "recommendation",
    "products",
    "product",
    "available",
    "please",
    "want",
    "need",
    "buy",
    "purchase",
    "under",
    "below",
    "above",
    "over",
    "less",
    "than",
    "more",
    "with",
    "for",
    "the",
    "and",
    "are",
    "is",
    "in",
    "stock",
    "now",
    "mens",
    "men",
    "women",
    "womens",
    "unisex",
    "rs",
    "inr",
  ];

  return message
    .toLowerCase()
    .replace(/[₹,]/g, "")
    .replace(/\d+/g, "")
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 1 && !ignoredWords.includes(word)
    );
};

// ============================================
// 3. GET RECOMMENDED PRODUCTS
// ============================================

const getRecommendedProducts = async (message) => {
  const filter = detectProductFilters(message);

  const keywords = extractSearchKeywords(message);

  if (keywords.length > 0) {
    filter.$and = keywords.map((keyword) => ({
      $or: [
        { name: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { brand: { $regex: keyword, $options: "i" } },
        { material: { $regex: keyword, $options: "i" } },
        { tags: { $regex: keyword, $options: "i" } },
      ],
    }));
  }

  return await Product.find(filter)
    .select(
      "_id name description price discountPrice countInStock category brand sizes colors material gender images rating numReviews"
    )
    .sort({ rating: -1, createdAt: -1 })
    .limit(5)
    .lean();
};

// ============================================
// 4. FORMAT ORDER DETAILS
// ============================================

const formatOrderDetails = (order) => {
  const shortId = order._id
    .toString()
    .slice(-8)
    .toUpperCase();

  const orderDate = new Date(
    order.createdAt
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const items = order.orderItems
    .map(
      (item) =>
        `• ${item.name} (Qty: ${item.quantity})`
    )
    .join("\n");

  let deliveryMessage = "";

  if (order.isDelivered) {
    deliveryMessage = order.deliveredAt
      ? `Delivered on: ${new Date(
          order.deliveredAt
        ).toLocaleDateString("en-IN")}`
      : "Your order has been delivered.";
  } else if (/shipped|dispatched|out for delivery/i.test(order.status)) {
    deliveryMessage = "Your order is on its way.";
  } else if (/cancelled|canceled/i.test(order.status)) {
    deliveryMessage = "Your order has been cancelled.";
  } else {
    deliveryMessage = "Your order is being processed.";
  }

  return `
## 📦 AUREN Order Update

**Order ID:** #${shortId}

**Order Date:** ${orderDate}

**Order Status:** ${order.status}

**Payment Status:** ${order.paymentStatus}

**Payment Completed:** ${order.isPaid ? "Yes" : "No"}

**Delivery Status:** ${deliveryMessage}

### Ordered Products

${items}

**Total Amount:** ₹${order.totalPrice}

Thank you for shopping with AUREN!
  `.trim();
};

// ============================================
// 5. FETCH ORDER
// ============================================

const findCustomerOrder = async (userId, orderId) => {
  if (!userId || !orderId) return null;

  return await Order.findOne({
    _id: orderId,
    user: userId,
  })
    .select(
      "_id orderItems totalPrice status paymentStatus isPaid isDelivered deliveredAt createdAt"
    )
    .lean();
};

// ============================================
// 6. ORDER TRACKING
// ============================================

const getOrderTracking = async (userId, message) => {
  if (!userId) {
    return {
      reply:
        "Please login to your AUREN account to check your order status.",
      products: [],
    };
  }

  const suppliedOrderId = detectOrderId(message);

  const conversation = getConversation(userId);

  const orderId =
    suppliedOrderId || conversation?.lastOrderId;

  // Use supplied or remembered Order ID
  if (orderId) {
    const order = await findCustomerOrder(userId, orderId);

    if (!order) {
      return {
        reply:
          "I couldn't find this order in your AUREN account. Please check your Order ID and try again.",
        products: [],
      };
    }

    updateConversation(userId, {
      lastOrderId: order._id.toString(),
    });

    return {
      reply: formatOrderDetails(order),
      products: [],
    };
  }

  // Fetch recent orders
  const orders = await Order.find({
    user: userId,
  })
    .select(
      "_id orderItems totalPrice status paymentStatus isPaid isDelivered deliveredAt createdAt"
    )
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  if (!orders.length) {
    return {
      reply:
        "I couldn't find any orders associated with your AUREN account.",
      products: [],
    };
  }

  if (orders.length === 1) {
    updateConversation(userId, {
      lastOrderId: orders[0]._id.toString(),
    });

    return {
      reply: formatOrderDetails(orders[0]),
      products: [],
    };
  }

  const orderList = orders
    .map((order, index) => {
      const shortId = order._id
        .toString()
        .slice(-8)
        .toUpperCase();

      return `${index + 1}. Order #${shortId} - ${order.status}`;
    })
    .join("\n");

  return {
    reply: `
I found ${orders.length} recent orders in your AUREN account.

${orderList}

Please share the complete Order ID of the order you want to check.
    `.trim(),
    products: [],
  };
};

// ============================================
// 7. EARLY DELIVERY REQUEST
// ============================================

const handleEarlyDelivery = async (userId) => {
  if (!userId) {
    return {
      reply:
        "Please login to your AUREN account so I can check your order details.",
      products: [],
    };
  }

  const conversation = getConversation(userId);

  if (conversation?.lastOrderId) {
    const order = await findCustomerOrder(
      userId,
      conversation.lastOrderId
    );

    if (order) {
      if (order.isDelivered) {
        return {
          reply:
            "Your order has already been delivered. Thank you for shopping with AUREN! ❤️",
          products: [],
        };
      }

      if (/cancelled|canceled/i.test(order.status)) {
        return {
          reply:
            "Your order has already been cancelled. If you need further assistance, please contact AUREN customer support.",
          products: [],
        };
      }

      return {
        reply: `
We understand that you would like to receive your order earlier! ❤️

**Order ID:** #${order._id
          .toString()
          .slice(-8)
          .toUpperCase()}

**Current Status:** ${order.status}

Your order is currently being processed.

We will do our best to help you receive it as soon as possible. However, an earlier delivery depends on dispatch and courier availability, so we cannot guarantee a specific delivery date.

For an urgent delivery request, you can also contact our customer support team:

📧 **pk1130011@gmail.com**

Thank you for shopping with AUREN! ❤️
        `.trim(),
        products: [],
      };
    }
  }

  return {
    reply: `
We understand that you would like to receive your order as soon as possible! ❤️

Please share your Order ID so I can check your current order status.

We will do our best to help you receive it earlier, subject to dispatch and courier availability.
    `.trim(),
    products: [],
  };
};

// ============================================
// 8. CANCELLATION REQUEST
// ============================================

const handleOrderCancellation = async (message, userId) => {
  if (!userId) {
    return {
      reply:
        "Please login to your AUREN account so I can help you with your order cancellation.",
      products: [],
    };
  }

  const text = normalizeMessage(message);

  const conversation = getConversation(userId);

  const cancellation = conversation?.cancellation;

  // ============================================
  // STEP 1: WAITING FOR CONFIRMATION
  // ============================================

  if (cancellation?.stage === "awaiting_confirmation") {
    if (isCancellationConfirmation(text)) {
      const order = await Order.findOne({
        _id: cancellation.orderId,
        user: userId,
      });

      if (!order) {
        clearCancellationState(userId);

        return {
          reply:
            "Sorry, I couldn't find your order. Please try again.",
          products: [],
        };
      }

      if (
        order.isDelivered ||
        order.status?.toLowerCase() !== "processing"
      ) {
        clearCancellationState(userId);

        return {
          reply: `
Sorry, your order cannot be cancelled through chatbot because its current status is "${order.status}".

Please contact AUREN customer support for assistance.
          `.trim(),
          products: [],
        };
      }

      const cancelledOrder = await Order.findOneAndUpdate(
        {
          _id: order._id,
          user: userId,
          status: "Processing",
          isDelivered: false,
        },
        {
          $set: {
            status: "Cancelled",
          },
        },
        {
          new: true,
        }
      );

      clearCancellationState(userId);

      if (!cancelledOrder) {
        return {
          reply:
            "Your order status has changed. Please check your order again or contact AUREN customer support.",
          products: [],
        };
      }

      return {
        reply: `
## ✅ Order Cancellation Successful

Your AUREN order has been cancelled successfully.

**Order ID:** #${cancelledOrder._id
          .toString()
          .slice(-8)
          .toUpperCase()}

**Order Status:** Cancelled

Your cancellation request has been processed successfully.

Thank you for shopping with AUREN! ❤️
        `.trim(),
        products: [],
      };
    }

    if (isCancellationRejection(text)) {
      clearCancellationState(userId);

      return {
        reply:
          "No problem! Your order has not been cancelled and will remain active. Thank you for shopping with AUREN. ❤️",
        products: [],
      };
    }

    return {
      reply:
        "Your order is ready for cancellation. Please reply **YES, CANCEL MY ORDER** to confirm or **NO** to keep your order.",
      products: [],
    };
  }

  // ============================================
  // STEP 2: GET ORDER ID
  // ============================================

  let orderId = detectOrderId(message);

  if (
    !orderId &&
    cancellation?.stage === "awaiting_order_id"
  ) {
    return {
      reply:
        "Please share your complete 24-character Order ID so I can check your cancellation request.",
      products: [],
    };
  }

  if (!orderId && conversation?.lastOrderId) {
    orderId = conversation.lastOrderId;
  }

  if (!orderId) {
    updateConversation(userId, {
      cancellation: {
        stage: "awaiting_order_id",
      },
    });

    return {
      reply: `
We can help you with your order cancellation.

Please share your complete Order ID so I can check whether your order is eligible for cancellation.

Your order will not be cancelled without your confirmation. ❤️
      `.trim(),
      products: [],
    };
  }

  const order = await findCustomerOrder(userId, orderId);

  if (!order) {
    return {
      reply:
        "I couldn't find this order in your AUREN account. Please check your Order ID and try again.",
      products: [],
    };
  }

  updateConversation(userId, {
    lastOrderId: order._id.toString(),
    cancellation: null,
  });

  // Only Processing orders are eligible
  if (
    order.isDelivered ||
    order.status?.toLowerCase() !== "processing"
  ) {
    return {
      reply: `
Sorry, this order is not eligible for cancellation through chatbot.

**Order ID:** #${order._id
        .toString()
        .slice(-8)
        .toUpperCase()}

**Current Status:** ${order.status}

Please contact AUREN customer support for assistance.
      `.trim(),
      products: [],
    };
  }

  // Save confirmation state
  updateConversation(userId, {
    cancellation: {
      stage: "awaiting_confirmation",
      orderId: order._id.toString(),
    },
  });

  const items = order.orderItems
    .map(
      (item) =>
        `• ${item.name} (Qty: ${item.quantity})`
    )
    .join("\n");

  return {
    reply: `
## 📦 AUREN Order Cancellation

I found your order successfully!

**Order ID:** #${order._id
      .toString()
      .slice(-8)
      .toUpperCase()}

**Order Status:** ${order.status}

**Order Amount:** ₹${order.totalPrice}

### Ordered Products

${items}

Would you like to proceed with cancelling this order?

Please reply **YES, CANCEL MY ORDER** to confirm.

Your order has NOT been cancelled yet. ❤️
    `.trim(),
    products: [],
  };
};

// ============================================
// 9. CUSTOMER SUPPORT
// ============================================

const handleCustomerSupport = () => {
  return {
    reply: `
## 💬 AUREN Customer Support

We'd be happy to help you! ❤️

To connect with our customer support team, please email us at:

📧 **pk1130011@gmail.com**

Please explain your issue in the email.

⏱️ **Response Time:** Our team will address your issue within 24 hours.

Thank you for choosing AUREN! ❤️
    `.trim(),
    products: [],
  };
};

// ============================================
// 10. MAIN CHATBOT SERVICE
// ============================================

const chatbotService = async (message, userId = null) => {
  try {
    const text = normalizeMessage(message);

    if (!text) {
      return {
        reply: "Please enter a message so I can help you.",
        products: [],
      };
    }

    const conversation = getConversation(userId);

    const orderId = detectOrderId(message);

    // ============================================
    // 1. SAVE PROVIDED ORDER ID
    // ============================================

    if (orderId && userId) {
      const order = await findCustomerOrder(userId, orderId);

      if (order) {
        updateConversation(userId, {
          lastOrderId: order._id.toString(),
        });
      }
    }

    // ============================================
    // 2. EARLY DELIVERY INTENT
    // ============================================

    // Delivery intent gets priority over pending cancellation.
    // "Thoda jaldi chahiye" must never trigger cancellation.

    if (detectUrgentDeliveryIntent(text)) {
      clearCancellationState(userId);

      return await handleEarlyDelivery(userId);
    }

    // ============================================
    // 3. CANCELLATION CONVERSATION
    // ============================================

    const currentConversation = getConversation(userId);

    if (
      currentConversation?.cancellation?.stage ===
      "awaiting_confirmation"
    ) {
      if (
        isCancellationConfirmation(text) ||
        isCancellationRejection(text)
      ) {
        return await handleOrderCancellation(
          message,
          userId
        );
      }

      // A new explicit cancellation request can continue
      // the cancellation flow.
      if (detectCancellationIntent(text)) {
        return await handleOrderCancellation(
          message,
          userId
        );
      }

      // Any other intent interrupts the cancellation flow.
      clearCancellationState(userId);
    }

    if (
      currentConversation?.cancellation?.stage ===
      "awaiting_order_id"
    ) {
      if (orderId || detectCancellationIntent(text)) {
        return await handleOrderCancellation(
          message,
          userId
        );
      }

      clearCancellationState(userId);
    }

    // ============================================
    // 4. NEW CANCELLATION REQUEST
    // ============================================

    if (detectCancellationIntent(text)) {
      return await handleOrderCancellation(
        message,
        userId
      );
    }

    // ============================================
    // 5. ORDER TRACKING
    // ============================================

    if (orderId || detectOrderIntent(text)) {
      return await getOrderTracking(
        userId,
        message
      );
    }

    // ============================================
    // 6. CUSTOMER SUPPORT
    // ============================================

    if (detectAgentIntent(text)) {
      return handleCustomerSupport();
    }

    // ============================================
    // 7. PRODUCT SEARCH
    // ============================================

    const productKeywords =
      /\b(product|products|coat|coats|jacket|jackets|clothing|clothes|wear|fashion|collection|collections|size|sizes|colour|color|price|prices|stock|available|men|mens|women|womens|unisex|buy|purchase|show|recommend|under|below|shirt|shirts|jeans|shoes|watch|watches|dress|dresses|bag|bags)\b/i;

    let products = [];

    if (productKeywords.test(message)) {
      products = await getRecommendedProducts(message);
    }

    if (products.length > 0) {
      return {
        reply: `I found ${products.length} matching product${
          products.length > 1 ? "s" : ""
        } for you. Here are our recommendations from AUREN!`,
        products,
      };
    }

    if (productKeywords.test(message)) {
      return {
        reply:
          "I couldn't find matching products for your requirements. Try changing your search or price range.",
        products: [],
      };
    }

    // ============================================
    // 8. DEFAULT RESPONSE
    // ============================================

    return {
      reply: `
Welcome to AUREN! ❤️

I can help you with:

• Finding products and recommendations.
• Checking product availability and prices.
• Tracking your orders.
• Checking delivery updates.
• Requesting earlier delivery.
• Order cancellation.
• Customer support.

How can I help you today?
      `.trim(),
      products: [],
    };
  } catch (error) {
    console.error("Chatbot Service Error:", error);
    throw error;
  }
};

export default chatbotService;