import { useState } from "react";
import axios from "axios";

const RazorpayButton = ({
  checkoutId,
  onSuccess,
  onError,
  user,
}) => {
  const [loading, setLoading] = useState(false);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      setLoading(true);

      if (!checkoutId) {
        throw new Error("Checkout ID is missing.");
      }

      // Load Razorpay Checkout script
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay Checkout.");
      }

      // Create Razorpay order from backend
      const orderResponse = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/razorpay/create-order`,
        {
          checkoutId,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      const {
        orderId,
        amount,
        currency,
        keyId,
      } = orderResponse.data;

      // Razorpay Checkout options
      const options = {
        key: keyId,
        amount,
        currency,
        name: "AUREN",
        description: "Secure Product Purchase",
        order_id: orderId,

        prefill: {
          name: user?.name || "",
          email: user?.email || "",
        },

        theme: {
          color: "#6D28D9",
        },

        handler: async function (response) {
          try {
            // Verify payment on backend
            const verificationResponse = await axios.post(
              `${import.meta.env.VITE_BACKEND_URL}/api/razorpay/verify-payment`,
              {
                checkoutId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("userToken")}`,
                },
              }
            );

            if (verificationResponse.data.success) {
              onSuccess?.(verificationResponse.data);
            } else {
              throw new Error("Payment verification failed.");
            }
          } catch (error) {
            console.error("Razorpay verification failed:", error);

            onError?.(
              error.response?.data?.message ||
                error.message ||
                "Payment verification failed."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (response) => {
        console.error("Razorpay payment failed:", response.error);

        setLoading(false);

        onError?.(
          response.error?.description ||
            "Payment failed. Please try again."
        );
      });

      razorpay.open();
    } catch (error) {
      console.error("Razorpay checkout error:", error);

      setLoading(false);

      onError?.(
        error.response?.data?.message ||
          error.message ||
          "Unable to start payment."
      );
    }
  };

  return (
    <button
      type="button"
      onClick={handlePayment}
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Processing...
        </>
      ) : (
        "Pay Securely with Razorpay"
      )}
    </button>
  );
};

export default RazorpayButton;