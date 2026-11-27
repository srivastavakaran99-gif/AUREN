// import {
//   PayPalProvider,
//   PayPalOneTimePaymentButton,
// } from "@paypal/react-paypal-js/sdk-v6";

// const PayPalButton = ({ amount, onSuccess, onError }) => {
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

//   // Create PayPal order
//   const handleCreateOrder = async () => {
//     try {
//       if (!backendUrl || !clientId) {
//         throw new Error("PayPal configuration is missing in frontend .env");
//       }

//       const response = await fetch(
//         `${backendUrl}/api/paypal/create-order`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//           },
//           body: JSON.stringify({ amount }),
//         }
//       );

//       const data = await response.json();

//       console.log("PayPal Create Order:", response.status, data);

//       if (!response.ok) {
//         throw new Error(
//           data.message || "PayPal order creation failed"
//         );
//       }

//       if (!data.orderId) {
//         throw new Error("PayPal order ID was not returned by the backend");
//       }

//       return { orderId: data.orderId };
//     } catch (error) {
//       console.error("PayPal Create Order Error:", error);

//       if (onError) {
//         onError(error);
//       }

//       throw error;
//     }
//   };

//   // Capture payment after buyer approval
//   const handleApprove = async ({ orderId }) => {
//     try {
//       if (!orderId) {
//         throw new Error("PayPal order ID is missing");
//       }

//       const response = await fetch(
//         `${backendUrl}/api/paypal/capture-order`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//           },
//           body: JSON.stringify({ orderId }),
//         }
//       );

//       const data = await response.json();

//       console.log("PayPal Capture Order:", response.status, data);

//       if (!response.ok) {
//         throw new Error(
//           data.message || "PayPal payment capture failed"
//         );
//       }

//       if (data.status !== "COMPLETED") {
//         throw new Error(
//           `Payment is not completed. Current status: ${data.status}`
//         );
//       }

//       console.log("PayPal payment completed successfully:", data);

//       // Notify checkout page after successful capture
//       if (onSuccess) {
//         await onSuccess({
//           orderId: data.orderId,
//           amount,
//           paymentDetails: data.paymentDetails,
//           paymentStatus: "Paid",
//         });
//       }
//     } catch (error) {
//       console.error("PayPal Payment Error:", error);

//       if (onError) {
//         onError(error);
//       }
//     }
//   };

//   const handleError = (error) => {
//     console.error("PayPal SDK Error:", error);

//     if (onError) {
//       onError(error);
//     }
//   };

//   return (
//     <PayPalProvider
//       clientId={clientId}
//       environment="sandbox"
//       components={["paypal-payments"]}
//       pageType="checkout"
//     >
//       <PayPalOneTimePaymentButton
//         createOrder={handleCreateOrder}
//         onApprove={handleApprove}
//         onError={handleError}
//         presentationMode="auto"
//       />
//     </PayPalProvider>
//   );
// };

// export default PayPalButton;

//===================== ALPHA 1
import {
  PayPalProvider,
  PayPalOneTimePaymentButton,
  PayPalGuestPaymentButton,
} from "@paypal/react-paypal-js/sdk-v6";

const PayPalButton = ({ amount, onSuccess, onError }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

  const handleCreateOrder = async () => {
    try {
      if (!backendUrl || !clientId) {
        throw new Error("PayPal configuration is missing.");
      }

      const response = await fetch(
        `${backendUrl}/api/paypal/create-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
          body: JSON.stringify({ amount }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.orderId) {
        throw new Error(
          data.message || "PayPal order creation failed."
        );
      }

      return { orderId: data.orderId };
    } catch (error) {
      console.error("PayPal Create Order Error:", error);
      onError?.(error);
      throw error;
    }
  };

  const handleApprove = async ({ orderId }) => {
    try {
      if (!orderId) {
        throw new Error("PayPal order ID is missing.");
      }

      const response = await fetch(
        `${backendUrl}/api/paypal/capture-order`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
          body: JSON.stringify({ orderId }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.status !== "COMPLETED") {
        throw new Error(
          data.message || "Payment capture failed."
        );
      }

      await onSuccess?.({
        orderId: data.orderId,
        amount,
        paymentDetails: data.paymentDetails,
        paymentStatus: "Paid",
      });
    } catch (error) {
      console.error("PayPal Payment Error:", error);
      onError?.(error);
      throw error;
    }
  };

  const handleError = (error) => {
    console.error("PayPal SDK Error:", error);
    onError?.(error);
  };

  return (
    <PayPalProvider
      clientId={clientId}
      environment="sandbox"
      components={[
        "paypal-payments",
        "paypal-guest-payments",
      ]}
      pageType="checkout"
    >
      <div className="space-y-4">

        {/* PayPal Account Payment */}
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-700">
            Pay with PayPal Account
          </p>

          <PayPalOneTimePaymentButton
            createOrder={handleCreateOrder}
            onApprove={handleApprove}
            onError={handleError}
            presentationMode="auto"
          />
        </div>

        {/* Guest Debit / Credit Card Payment */}
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-700">
            Or Pay Without a PayPal Account
          </p>

          <PayPalGuestPaymentButton
            createOrder={handleCreateOrder}
            onApprove={handleApprove}
            onError={handleError}
          />
        </div>

      </div>
    </PayPalProvider>
  );
};

export default PayPalButton;