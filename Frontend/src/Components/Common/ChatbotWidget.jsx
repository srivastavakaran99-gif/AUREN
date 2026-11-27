import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import ReactMarkdown from "react-markdown";

import { addToCart } from "../../redux/slices/cartSlice";

import "./ChatbotWidget.css";

// ============================================
// QUICK ACTIONS CONFIGURATION
// ============================================

const quickActions = [
  {
    id: "track",
    icon: "📦",
    label: "Track My Order",
    message: "I want to track my order.",
  },
  {
    id: "details",
    icon: "🧾",
    label: "Order Details",
    message: "Show me my order details.",
  },
  {
    id: "cancel",
    icon: "❌",
    label: "Cancel Order",
    message: "I want to cancel my order.",
  },
  {
    id: "delivery",
    icon: "🚚",
    label: "Early Delivery",
    message: "Can my order be delivered earlier?",
  },
  {
    id: "products",
    icon: "🛍️",
    label: "Find Products",
    message: "Help me find products.",
  },
  {
    id: "payment",
    icon: "💳",
    label: "Payment Issue",
    message: "I need help with a payment issue.",
  },
  {
    id: "support",
    icon: "👨‍💻",
    label: "Talk to Support",
    message: "I want to contact customer support.",
  },
];

const ChatbotWidget = () => {
  const dispatch = useDispatch();

  const { user, guestId } = useSelector((state) => state.auth);

  // ============================================
  // STATES
  // ============================================

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [showQuickActions, setShowQuickActions] = useState(true);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! 👋 Welcome to **AUREN**.\n\nHow can I help you today?",
      products: [],
    },
  ]);

  const [selectedOptions, setSelectedOptions] = useState({});
  const [cartLoading, setCartLoading] = useState({});
  const [cartStatus, setCartStatus] = useState({});

  const messagesEndRef = useRef(null);
  const widgetRef = useRef(null);

  // ============================================
  // OUTSIDE CLICK + ESCAPE TO CLOSE
  // ============================================

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        widgetRef.current &&
        !widgetRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // ============================================
  // PRICE FORMAT
  // ============================================

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // ============================================
  // AUTO SCROLL
  // ============================================

  useEffect(() => {
    if (!isOpen) return;

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading, isOpen, showQuickActions]);

  // ============================================
  // UPDATE PRODUCT OPTIONS
  // ============================================

  const handleOptionChange = (productId, field, value) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  // ============================================
  // ADD PRODUCT TO CART
  // ============================================

  const handleAddToCart = async (product) => {
    const productId = product._id;

    const selected = selectedOptions[productId] || {};

    const size = selected.size || product.sizes?.[0] || "";
    const color = selected.color || product.colors?.[0] || "";

    if (product.sizes?.length > 0 && !size) {
      setCartStatus((prev) => ({
        ...prev,
        [productId]: "Please select a size.",
      }));

      return;
    }

    if (product.colors?.length > 0 && !color) {
      setCartStatus((prev) => ({
        ...prev,
        [productId]: "Please select a color.",
      }));

      return;
    }

    setCartLoading((prev) => ({
      ...prev,
      [productId]: true,
    }));

    setCartStatus((prev) => ({
      ...prev,
      [productId]: "",
    }));

    try {
      const result = await dispatch(
        addToCart({
          productId,
          quantity: 1,
          size,
          color,
          guestId,
          userId: user?._id,
        })
      );

      if (addToCart.fulfilled.match(result)) {
        setCartStatus((prev) => ({
          ...prev,
          [productId]: "Added to cart successfully!",
        }));
      } else {
        setCartStatus((prev) => ({
          ...prev,
          [productId]:
            result.payload?.message ||
            "Unable to add product to cart.",
        }));
      }
    } catch (error) {
      console.error("Add to Cart Error:", error);

      setCartStatus((prev) => ({
        ...prev,
        [productId]: "Something went wrong. Please try again.",
      }));
    } finally {
      setCartLoading((prev) => ({
        ...prev,
        [productId]: false,
      }));
    }
  };

  // ============================================
  // PRODUCT CARD
  // ============================================

  const ProductCard = ({ product }) => {
    const selected = selectedOptions[product._id] || {};

    const originalPrice = product.price || 0;

    const sellingPrice =
      product.discountPrice &&
      product.discountPrice < originalPrice
        ? product.discountPrice
        : originalPrice;

    const discountPercentage =
      originalPrice > sellingPrice
        ? Math.round(
            ((originalPrice - sellingPrice) / originalPrice) * 100
          )
        : 0;

    const image = product.images?.[0]?.url;

    const sizes = product.sizes || [];
    const colors = product.colors || [];

    const selectedSize = selected.size || sizes[0] || "";
    const selectedColor = selected.color || colors[0] || "";

    return (
      <div className="chatbot-product-card">
        <div className="chatbot-product-image">
          {image ? (
            <img
              src={image}
              alt={product.images?.[0]?.altText || product.name}
              loading="lazy"
            />
          ) : (
            <div className="chatbot-no-image">
              No Image Available
            </div>
          )}

          {discountPercentage > 0 && (
            <span className="chatbot-discount">
              {discountPercentage}% OFF
            </span>
          )}
        </div>

        <div className="chatbot-product-details">
          <h4>{product.name}</h4>

          {product.brand && product.brand !== "Unbranded" && (
            <p className="chatbot-product-brand">
              {product.brand}
            </p>
          )}

          <div className="chatbot-product-prices">
            <strong>{formatPrice(sellingPrice)}</strong>

            {discountPercentage > 0 && (
              <del>{formatPrice(originalPrice)}</del>
            )}
          </div>

          <div className="chatbot-product-rating">
            ⭐ {product.rating || 0}
          </div>

          {sizes.length > 0 && (
            <div className="chatbot-product-option">
              <label>Size:</label>

              <select
                value={selectedSize}
                onChange={(e) =>
                  handleOptionChange(
                    product._id,
                    "size",
                    e.target.value
                  )
                }
              >
                {sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          )}

          {colors.length > 0 && (
            <div className="chatbot-product-option">
              <label>Color:</label>

              <select
                value={selectedColor}
                onChange={(e) =>
                  handleOptionChange(
                    product._id,
                    "color",
                    e.target.value
                  )
                }
              >
                {colors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
          )}

          <p
            className={
              product.countInStock > 0
                ? "chatbot-in-stock"
                : "chatbot-out-stock"
            }
          >
            {product.countInStock > 0
              ? `${product.countInStock} available`
              : "Out of Stock"}
          </p>

          <button
            type="button"
            className="chatbot-add-cart"
            disabled={
              product.countInStock <= 0 ||
              cartLoading[product._id]
            }
            onClick={() => handleAddToCart(product)}
          >
            {cartLoading[product._id]
              ? "Adding..."
              : "Add to Cart"}
          </button>

          {cartStatus[product._id] && (
            <p className="chatbot-cart-status">
              {cartStatus[product._id]}
            </p>
          )}
        </div>
      </div>
    );
  };

  // ============================================
  // SEND MESSAGE TO BACKEND
  // ============================================

  const sendMessage = async (userMessage) => {
    const trimmedMessage = userMessage.trim();

    if (!trimmedMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: trimmedMessage,
      },
    ]);

    setMessage("");

    // Hide quick actions after sending a message
    setShowQuickActions(false);

    setLoading(true);

    try {
      const token = localStorage.getItem("userToken");

      const { data } = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/chatbot/message`,
        {
          message: trimmedMessage,
        },
        {
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        }
      );

      if (!data.success) {
        throw new Error(data.message || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply,
          products: data.products || [],
        },
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Sorry, I am unable to respond right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // MANUAL MESSAGE SUBMISSION
  // ============================================

  const handleSendMessage = (e) => {
    e.preventDefault();

    sendMessage(message);
  };

  // ============================================
  // QUICK ACTION CLICK
  // ============================================

  const handleQuickAction = (action) => {
    if (loading) return;

    setShowQuickActions(false);

    sendMessage(action.message);
  };

  // ============================================
  // TOGGLE QUICK ACTIONS
  // ============================================

  const handleToggleQuickActions = () => {
    if (loading) return;

    setShowQuickActions((prev) => !prev);
  };

  // ============================================
  // CHATBOT UI
  // ============================================

  return (
    <div className="chatbot-widget" ref={widgetRef}>
      {/* FLOATING AI BUTTON */}

      <button
        type="button"
        className={`chatbot-toggle ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        aria-expanded={isOpen}
      >
        {!isOpen ? (
          <span className="chatbot-toggle-logo">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M24 5L28.5 18.5L42 23L28.5 27.5L24 41L19.5 27.5L6 23L19.5 18.5L24 5Z"
                fill="currentColor"
              />

              <circle
                cx="36"
                cy="10"
                r="3"
                fill="currentColor"
              />
            </svg>
          </span>
        ) : (
          <span className="chatbot-toggle-close">×</span>
        )}

        {!isOpen && (
          <span className="chatbot-toggle-tooltip">
            Chat with AUREN AI
          </span>
        )}

        {!isOpen && (
          <span className="chatbot-toggle-pulse"></span>
        )}
      </button>

      {/* CHATBOT WINDOW */}

      <div
        className={`chatbot-window ${
          isOpen
            ? "chatbot-window-open"
            : "chatbot-window-closed"
        }`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {/* HEADER */}

        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div className="chatbot-avatar">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 5L28.5 18.5L42 23L28.5 27.5L24 41L19.5 27.5L6 23L19.5 18.5L24 5Z"
                  fill="currentColor"
                />

                <circle
                  cx="36"
                  cy="10"
                  r="3"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div className="chatbot-heading">
              <h3>AUREN Assistant</h3>

              <div className="chatbot-status">
                <span className="chatbot-status-dot"></span>
                Online · Ready to help
              </div>
            </div>
          </div>

          <button
            type="button"
            className="chatbot-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close chatbot"
          >
            ×
          </button>
        </div>

        {/* MESSAGES */}

        <div className="chatbot-messages">
          <div className="chatbot-date-label">
            <span></span>
            AUREN CUSTOMER SUPPORT
            <span></span>
          </div>

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chatbot-message-row ${
                msg.role === "user"
                  ? "user-message-row"
                  : "assistant-message-row"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="chatbot-message-avatar">
                  A
                </div>
              )}

              <div
                className={`chatbot-message ${
                  msg.role === "user"
                    ? "user-message"
                    : "assistant-message"
                }`}
              >
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              {msg.role === "assistant" &&
                msg.products?.length > 0 && (
                  <div className="chatbot-products-list">
                    {msg.products.map((product) => (
                      <ProductCard
                        key={product._id}
                        product={product}
                      />
                    ))}
                  </div>
                )}
            </div>
          ))}

          {/* QUICK ACTIONS */}

          {showQuickActions && !loading && (
            <div className="chatbot-quick-actions">
              <p className="chatbot-quick-actions-title">
                How can we help you?
              </p>

              <div className="chatbot-quick-actions-grid">
                {quickActions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    className="chatbot-quick-action"
                    onClick={() => handleQuickAction(action)}
                    disabled={loading}
                  >
                    <span className="chatbot-quick-action-icon">
                      {action.icon}
                    </span>

                    <span className="chatbot-quick-action-label">
                      {action.label}
                    </span>

                    <span className="chatbot-quick-action-arrow">
                      →
                    </span>
                  </button>
                ))}
              </div>

              <p className="chatbot-quick-actions-hint">
                Select an option or type your own question below.
              </p>
            </div>
          )}

          {/* TYPING INDICATOR */}

          {loading && (
            <div className="chatbot-message-row assistant-message-row">
              <div className="chatbot-message-avatar">
                A
              </div>

              <div className="chatbot-message assistant-message chatbot-typing">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef}></div>
        </div>

        {/* INPUT AREA */}

        <form
          className="chatbot-input-area"
          onSubmit={handleSendMessage}
        >
          {/* QUICK OPTIONS TOGGLE */}

          <button
            type="button"
            className={`chatbot-options-toggle ${
              showQuickActions ? "active" : ""
            }`}
            onClick={handleToggleQuickActions}
            disabled={loading}
            aria-label={
              showQuickActions
                ? "Hide quick options"
                : "Show quick options"
            }
            aria-expanded={showQuickActions}
            title="Quick Options"
          >
            {showQuickActions ? (
              <span className="chatbot-options-close-icon">
                ×
              </span>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5V19M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          {/* MESSAGE INPUT */}

          <input
            type="text"
            placeholder="Ask AUREN anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={loading}
            maxLength={1000}
          />

          {/* SEND BUTTON */}

          <button
            type="submit"
            disabled={!message.trim() || loading}
            aria-label="Send message"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M22 2L11 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />

              <path
                d="M22 2L15 22L11 13L2 9L22 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>

        {/* FOOTER */}

        <div className="chatbot-footer">
          <span>✦</span>
          Powered by AUREN AI Assistant
        </div>
      </div>
    </div>
  );
};

export default ChatbotWidget;