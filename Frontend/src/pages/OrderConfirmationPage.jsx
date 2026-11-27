// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import CheckOut from "../Components/Cart/CheckOut";
// import { useDispatch } from "react-redux";
// import { clearCart } from "../redux/slices/cartSlice";

// const OrderConfirmationPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const orderId = location.state?.orderId;
//   const [order, setOrder] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
  


//   useEffect(() => {
//     const fetchOrder = async () => {
//       if (!orderId) {
//         setError("Order ID is missing.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const response = await axios.get(
//           `${import.meta.env.VITE_BACKEND_URL}/api/orders/${orderId}`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("userToken")}`,
//             },
//           }
//         );

//         setOrder(response.data);
//       } catch (err) {
//         console.error(
//           "Failed to fetch order:",
//           err.response?.data || err.message
//         );

//         setError(
//           err.response?.data?.message || "Unable to load order details."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrder();
//   }, [orderId]);

//   const calculatedEstimatedDelivery = (createdAt) => {
//     const deliveryDate = new Date(createdAt);
//     deliveryDate.setDate(deliveryDate.getDate() + 10);

//     return deliveryDate.toLocaleDateString();
//   };

//   if (loading) {
//     return (
//       <div className="max-w-4xl mx-auto p-6">
//         <p>Loading order details...</p>
//       </div>
//     );
//   }

//   if (error || !order) {
//     return (
//       <div className="max-w-4xl mx-auto p-6">
//         <p className="text-red-600">
//           {error || "Order not found."}
//         </p>

//         <button
//           onClick={() => navigate("/")}
//           className="mt-4 bg-black text-white px-5 py-2 rounded"
//         >
//           Continue Shopping
//         </button>
//       </div>
//     );
//   }

//   const shippingAddress = order.shippingAddress || {};

//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white">
//       <h1 className="text-4xl font-bold text-center text-emerald-700 mb-8">
//         Thank You For Your Order!
//       </h1>

//       <div className="p-6 rounded-lg border">
//         {/* Order ID and Date */}
//         <div className="flex flex-col sm:flex-row justify-between gap-4 mb-12">
//           <div>
//             <h2 className="text-xl font-semibold break-all">
//               Order ID: {order._id}
//             </h2>

//             <p className="text-gray-500 mt-2">
//               Order Date:{" "}
//               {order.createdAt
//                 ? new Date(order.createdAt).toLocaleDateString()
//                 : "Not available"}
//             </p>
//           </div>

//           <div>
//             <p className="text-emerald-700 text-sm">
//               Estimated Delivery:{" "}
//               {order.createdAt
//                 ? calculatedEstimatedDelivery(order.createdAt)
//                 : "Not available"}
//             </p>
//           </div>
//         </div>

//         {/* Ordered Items */}
//         <div className="mb-12">
//           <h3 className="text-lg font-semibold mb-4">
//             Ordered Items
//           </h3>

//           {order.orderItems?.map((item, index) => (
//             <div
//               key={item._id || item.productId || index}
//               className="flex items-center mb-4 border-b pb-4 gap-3"
//             >
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="w-16 h-16 object-cover rounded-md"
//               />

//               <div>
//                 <h4 className="text-md font-semibold">
//                   {item.name}
//                 </h4>

//                 <p className="text-sm text-gray-500">
//                   {item.color} | {item.size}
//                 </p>
//               </div>

//               <div className="ml-auto text-right">
//                 <p className="text-md">
//                   ${Number(item.price).toFixed(2)}
//                 </p>

//                 <p className="text-sm text-gray-500">
//                   Qty: {item.quantity}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Order Total */}
//         <div className="flex justify-between items-center border-b pb-4 mb-6">
//           <h3 className="text-lg font-semibold">Total</h3>

//           <p className="text-xl font-semibold">
//             ${Number(order.totalPrice).toFixed(2)}
//           </p>
//         </div>

//         {/* Payment and Delivery Information */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
//           <div>
//             <h4 className="text-lg font-semibold mb-2">
//               Payment
//             </h4>

//             <p className="text-gray-600">
//               {order.paymentMethod || "PayPal"}
//             </p>

//             <p className="text-emerald-700 mt-2">
//               Payment Status: {order.paymentStatus || "Paid"}
//             </p>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-2">
//               Delivery
//             </h4>

//             <p className="text-gray-600">
//               {shippingAddress.address}
//             </p>

//             <p className="text-gray-600">
//               {[shippingAddress.city, shippingAddress.postalCode]
//                 .filter(Boolean)
//                 .join(", ")}
//             </p>

//             <p className="text-gray-600">
//               {shippingAddress.country}
//             </p>
//           </div>
//         </div>

//         <button
//           onClick={() => navigate("/")}
//           className="mt-8 w-full bg-black text-white py-3 rounded hover:bg-gray-800"
//         >
//           Continue Shopping
//         </button>
//       </div>
//     </div>
//   );
// };

// export default OrderConfirmationPage;

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import {
FiCheck,
FiPackage,
FiCalendar,
FiMapPin,
FiCreditCard,
FiShield,
FiArrowRight,
FiShoppingBag,
FiTruck,
FiCopy,
} from "react-icons/fi";

import { useCurrency } from "../context/CurrencyContext";

const OrderConfirmationPage = () => {
const location = useLocation();
const navigate = useNavigate();

const orderId = location.state?.orderId;
const { currency } = useCurrency();

const [order, setOrder] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [copied, setCopied] = useState(false);

// Currency conversion and formatting
const formatPrice = (price) => {
const exchangeRate = 90;
const numericPrice = Number(price) || 0;


const convertedPrice =
  currency === "INR"
    ? numericPrice * exchangeRate
    : numericPrice;

return new Intl.NumberFormat(
  currency === "INR" ? "en-IN" : "en-US",
  {
    style: "currency",
    currency: currency === "INR" ? "INR" : "USD",
    maximumFractionDigits: 2,
  }
).format(convertedPrice);


};

// Fetch Order Details
useEffect(() => {
const fetchOrder = async () => {
if (!orderId) {
setError("Order ID is missing.");
setLoading(false);
return;
}


  try {
    const response = await axios.get(
      `${import.meta.env.VITE_BACKEND_URL}/api/orders/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      }
    );

    setOrder(response.data);
  } catch (err) {
    console.error(
      "Failed to fetch order:",
      err.response?.data || err.message
    );

    setError(
      err.response?.data?.message ||
        "Unable to load order details."
    );
  } finally {
    setLoading(false);
  }
};

fetchOrder();


}, [orderId]);

// Calculate Estimated Delivery
const calculatedEstimatedDelivery = (createdAt) => {
const deliveryDate = new Date(createdAt);
deliveryDate.setDate(deliveryDate.getDate() + 10);


return deliveryDate.toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});


};

// Format Order Date
const formatDate = (date) => {
if (!date) return "Not available";


return new Date(date).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});


};

// Copy Order ID
const handleCopyOrderId = async () => {
try {
await navigator.clipboard.writeText(order._id);
setCopied(true);


  setTimeout(() => {
    setCopied(false);
  }, 2000);
} catch (err) {
  console.error("Unable to copy order ID:", err);
}


};

// Loading State
if (loading) {
return ( <div className="flex min-h-[70vh] items-center justify-center bg-[#f8f7ff] px-4"> <div className="rounded-3xl border border-indigo-100 bg-white p-10 text-center shadow-xl shadow-indigo-100/40"> <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-indigo-100 border-t-violet-600" />


      <h2 className="font-bold text-gray-800">
        Loading Your Order
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Please wait while we retrieve your order details.
      </p>
    </div>
  </div>
);


}

// Error State
if (error || !order) {
return ( <div className="flex min-h-[70vh] items-center justify-center bg-[#f8f7ff] px-4 py-10"> <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/30"> <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50"> <FiPackage className="text-2xl text-red-500" /> </div>


      <h2 className="text-xl font-extrabold text-gray-800">
        Unable to Load Order
      </h2>

      <p className="mt-3 text-sm leading-6 text-red-500">
        {error || "Order not found."}
      </p>

      <button
        type="button"
        onClick={() => navigate("/")}
        className="mt-7 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        Continue Shopping
      </button>
    </div>
  </div>
);


}

const shippingAddress = order.shippingAddress || {};

const paymentStatus = order.paymentStatus || "Paid";

const isPaid = paymentStatus.toLowerCase() === "paid";

const totalItems = order.orderItems?.reduce(
(total, item) => total + (Number(item.quantity) || 0),
0
) || 0;

return ( <div className="relative min-h-screen overflow-hidden bg-[#f8f7ff] px-4 py-10 sm:px-6 lg:py-14">


  {/* Background Glow Effects */}
  <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[110px]" />

  <div className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-pink-200/30 blur-[120px]" />

  <div className="relative mx-auto max-w-5xl">

    {/* Success Hero Section */}
    <div className="mb-10 text-center">

      {/* Success Icon */}
      <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">
        <div className="absolute inset-0 animate-ping rounded-full bg-green-200/40" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600 shadow-xl shadow-green-200">
          <FiCheck className="text-4xl text-white" strokeWidth={3} />
        </div>
      </div>

      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2">
        <span className="h-2 w-2 rounded-full bg-green-500" />

        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-green-700">
          Order Successfully Placed
        </span>
      </div>

      <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
        Thank You For{" "}
        <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
          Your Order!
        </span>
      </h1>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
        Your order has been received successfully. We're getting
        everything ready and look forward to delivering your
        favourites.
      </p>
    </div>

    {/* Main Confirmation Card */}
    <div className="overflow-hidden rounded-3xl border border-indigo-100/80 bg-white shadow-[0_15px_55px_rgba(79,70,229,0.09)]">

      {/* Order Confirmation Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-7 sm:px-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-pink-300/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-100">
              <FiShoppingBag />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                AUREN ORDER CONFIRMATION
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              Your Order is Confirmed!
            </h2>

            <p className="mt-2 text-xs text-indigo-100">
              Thank you for choosing AUREN.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white">
              <FiPackage className="text-xl" />
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-indigo-100">
                Total Items
              </p>

              <p className="text-lg font-extrabold text-white">
                {totalItems}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">

        {/* Order ID and Date */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-white p-5">
            <div className="mb-3 flex items-center gap-2 text-indigo-600">
              <FiPackage />

              <span className="text-[10px] font-bold uppercase tracking-wider">
                Order ID
              </span>
            </div>

            <div className="flex items-center gap-2">
              <p className="min-w-0 break-all text-sm font-extrabold text-gray-800">
                {order._id}
              </p>

              <button
                type="button"
                onClick={handleCopyOrderId}
                aria-label="Copy order ID"
                title="Copy order ID"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm transition hover:bg-indigo-600 hover:text-white"
              >
                {copied ? (
                  <FiCheck />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {copied && (
              <p className="mt-2 text-xs font-semibold text-green-600">
                Order ID copied!
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/80 to-white p-5">
            <div className="mb-3 flex items-center gap-2 text-violet-600">
              <FiCalendar />

              <span className="text-[10px] font-bold uppercase tracking-wider">
                Order Date
              </span>
            </div>

            <p className="text-sm font-extrabold text-gray-800">
              {formatDate(order.createdAt)}
            </p>

            <p className="mt-2 text-xs text-gray-400">
              Your purchase date
            </p>
          </div>
        </div>

        {/* Estimated Delivery */}
        <div className="mb-9 flex flex-col gap-4 rounded-2xl border border-green-100 bg-gradient-to-r from-green-50 via-emerald-50/70 to-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-green-600 shadow-sm">
              <FiTruck className="text-2xl" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                Estimated Delivery
              </p>

              <p className="mt-1 text-lg font-extrabold text-gray-800">
                {order.createdAt
                  ? calculatedEstimatedDelivery(order.createdAt)
                  : "Not available"}
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-green-200 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-green-700">
            Order Processing
          </span>
        </div>

        {/* Ordered Items */}
        <div className="mb-9">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">
                Ordered Items
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Products included in your order
              </p>
            </div>

            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
              {order.orderItems?.length || 0} Products
            </span>
          </div>

          <div className="space-y-4">
            {order.orderItems?.map((item, index) => (
              <div
                key={item._id || item.productId || index}
                className="group flex items-center gap-3 rounded-2xl border border-indigo-100/70 bg-gradient-to-br from-white to-violet-50/50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-indigo-100/50 sm:gap-5 sm:p-4"
              >
                {/* Product Image */}
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 sm:h-24 sm:w-20">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Product Details */}
                <div className="min-w-0 flex-1">
                  <h4 className="line-clamp-2 text-sm font-bold text-gray-800 sm:text-base">
                    {item.name}
                  </h4>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-600">
                      {item.size}
                    </span>

                    <span className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-600">
                      {item.color}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Quantity: {item.quantity}
                  </p>
                </div>

                {/* Product Price */}
                <div className="shrink-0 text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                    Price
                  </p>

                  <p className="mt-1 text-sm font-extrabold text-indigo-700 sm:text-base">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Total */}
        <div className="mb-9 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-pink-50/50 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-500">
              Items Total
            </span>

            <span className="font-bold text-gray-800">
              {formatPrice(order.totalPrice)}
            </span>
          </div>

          <div className="mb-5 flex items-center justify-between text-sm">
            <span className="font-medium text-gray-500">
              Shipping
            </span>

            <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
              Free
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-indigo-200/70 pt-5">
            <div>
              <p className="text-base font-extrabold text-gray-900">
                Total Paid
              </p>

              <p className="mt-1 text-[10px] text-gray-400">
                Order amount
              </p>
            </div>

            <p className="text-2xl font-extrabold text-transparent bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-600 bg-clip-text">
              {formatPrice(order.totalPrice)}
            </p>
          </div>
        </div>

        {/* Payment and Delivery Information */}
        <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Payment Information */}
          <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FiCreditCard className="text-lg" />
              </div>

              <h4 className="font-extrabold text-gray-800">
                Payment Details
              </h4>
            </div>

            <p className="text-sm font-semibold text-gray-700">
              {order.paymentMethod || "PayPal"}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isPaid ? "bg-green-500" : "bg-amber-500"
                }`}
              />

              <span
                className={`text-xs font-bold ${
                  isPaid ? "text-green-600" : "text-amber-600"
                }`}
              >
                Payment Status: {paymentStatus}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
              <FiShield className="text-green-500" />
              Secure Payment
            </div>
          </div>

          {/* Delivery Information */}
          <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FiMapPin className="text-lg" />
              </div>

              <h4 className="font-extrabold text-gray-800">
                Delivery Address
              </h4>
            </div>

            <p className="text-sm font-bold text-gray-800">
              {[shippingAddress.firstName, shippingAddress.lastName]
                .filter(Boolean)
                .join(" ")}
            </p>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {shippingAddress.address}
            </p>

            <p className="text-sm leading-6 text-gray-500">
              {[shippingAddress.city, shippingAddress.postalCode]
                .filter(Boolean)
                .join(", ")}
            </p>

            <p className="text-sm leading-6 text-gray-500">
              {shippingAddress.country}
            </p>

            {shippingAddress.phone && (
              <p className="mt-3 border-t border-gray-100 pt-3 text-xs text-gray-400">
                Phone: {shippingAddress.phone}
              </p>
            )}
          </div>
        </div>

        {/* Continue Shopping */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-indigo-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200 active:translate-y-0"
        >
          Continue Shopping

          <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <p className="mt-5 text-center text-xs text-gray-400">
          Thank you for shopping with AUREN. We appreciate your trust!
        </p>
      </div>
    </div>
  </div>
</div>


);
};

export default OrderConfirmationPage;
