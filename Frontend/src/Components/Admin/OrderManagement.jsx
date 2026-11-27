// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
// fetchAllOrders,
// updateOrderStatus,
// } from "../../redux/slices/adminOrderSlice";

// const OrderManagement = () => {
// const dispatch = useDispatch();
// const navigate = useNavigate();

// const [searchOrderId, setSearchOrderId] = useState("");

// const { user } = useSelector((state) => state.auth);
// const { orders, loading, error } = useSelector(
// (state) => state.adminOrders
// );

// useEffect(() => {
// if (!user || user.role !== "admin") {
// navigate("/");
// } else {
// dispatch(fetchAllOrders());
// }
// }, [dispatch, user, navigate]);

// const handleStatusChange = (orderId, status) => {
// dispatch(updateOrderStatus({ id: orderId, status }));
// };

// // Filter orders using Order ID
// const filteredOrders = orders.filter((order) =>
// order._id.toLowerCase().includes(searchOrderId.trim().toLowerCase())
// );

// if (loading) return <p>Loading...</p>;
// if (error) return <p>Error: {error}</p>;

// return ( <div className="max-w-7xl mx-auto p-6"> <h2 className="text-2xl font-bold mb-6">Order Management</h2>

//   {/* Order ID Search Bar */}
//   <div className="mb-6">
//     <div className="flex flex-col sm:flex-row gap-3">
//       <input
//         type="text"
//         placeholder="Search order by Order ID..."
//         value={searchOrderId}
//         onChange={(e) => setSearchOrderId(e.target.value)}
//         className="w-full sm:max-w-md px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//       />

//       {searchOrderId && (
//         <button
//           type="button"
//           onClick={() => setSearchOrderId("")}
//           className="px-5 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
//         >
//           Clear Search
//         </button>
//       )}
//     </div>

//     <p className="text-sm text-gray-500 mt-2">
//       {searchOrderId
//         ? `${filteredOrders.length} matching order(s) found`
//         : `Total Orders: ${orders.length}`}
//     </p>
//   </div>

//   <div className="overflow-auto shadow-md sm:rounded-lg">
//     <table className="min-w-full text-left text-gray-500">
//       <thead className="bg-gray-100 text-xs uppercase text-gray-700">
//         <tr>
//           <th className="py-3 px-4">Order ID</th>
//           <th className="py-3 px-4">Customer</th>
//           <th className="py-3 px-4">Total Price</th>
//           <th className="py-3 px-4">Status</th>
//           <th className="py-3 px-4">Actions</th>
//         </tr>
//       </thead>

//       <tbody>
//         {filteredOrders.length > 0 ? (
//           filteredOrders.map((order) => (
//             <tr
//               key={order._id}
//               className="border-b hover:bg-gray-50"
//             >
//               <td className="py-4 px-4 font-medium text-gray-900 whitespace-nowrap">
//                 #{order._id}
//               </td>

//               <td className="p-4">
//                 {order.user?.name || "N/A"}
//               </td>

//               <td className="p-4">
//                 ${Number(order.totalPrice || 0).toFixed(2)}
//               </td>

//               <td className="p-4">
//                 <select
//                   value={order.status}
//                   onChange={(e) =>
//                     handleStatusChange(order._id, e.target.value)
//                   }
//                   className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5"
//                 >
//                   <option value="Processing">Processing</option>
//                   <option value="Shipped">Shipped</option>
//                   <option value="Delivered">Delivered</option>
//                   <option value="Cancelled">Cancelled</option>
//                 </select>
//               </td>

//               <td className="p-4">
//                 <button
//                   onClick={() =>
//                     handleStatusChange(order._id, "Delivered")
//                   }
//                   disabled={order.status === "Delivered"}
//                   className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
//                 >
//                   Mark as Delivered
//                 </button>
//               </td>
//             </tr>
//           ))
//         ) : (
//           <tr>
//             <td
//               colSpan={5}
//               className="p-4 text-center text-gray-500"
//             >
//               {searchOrderId
//                 ? "No order found with this Order ID."
//                 : "No Orders found."}
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>
//   </div>
// </div>

// );
// };

// export default OrderManagement;

//----------------- alpha 1
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { createPortal } from "react-dom";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  fetchAllOrders,
  updateOrderStatus,
} from "../../redux/slices/adminOrderSlice";

import { useCurrency } from "../../context/CurrencyContext";

// ================= CURRENCY CONFIGURATION =================

// Same fallback exchange rate used by backend Razorpay configuration.
// Backend: Number(process.env.EXCHANGE_RATE || 90)

const DEFAULT_EXCHANGE_RATE = 90;

// ================= STATUS CONFIGURATION =================

const statusOptions = [
  {
    value: "Processing",
    label: "Processing",
    description: "Order is being prepared",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    dot: "bg-amber-500",
    icon: "clock",
  },
  {
    value: "Shipped",
    label: "Shipped",
    description: "Order is on its way",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    dot: "bg-blue-500",
    icon: "truck",
  },
  {
    value: "Delivered",
    label: "Delivered",
    description: "Order successfully delivered",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    icon: "check",
  },
  {
    value: "Cancelled",
    label: "Cancelled",
    description: "Order has been cancelled",
    color: "text-red-700",
    bg: "bg-red-50",
    border: "border-red-200",
    dot: "bg-red-500",
    icon: "close",
  },
];

// ================= COMMON HELPERS =================

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format currency

const formatCurrency = (amount, currency = "USD") => {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return "N/A";
  }

  const validCurrency = currency === "INR" ? "INR" : "USD";

  return new Intl.NumberFormat(validCurrency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency: validCurrency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericAmount);
};

// Get exchange rate saved with order.
// Old orders without exchangeRate use backend's default rate.

const getOrderExchangeRate = (order) => {
  const savedRate = Number(order?.exchangeRate);

  if (Number.isFinite(savedRate) && savedRate > 0) {
    return savedRate;
  }

  return DEFAULT_EXCHANGE_RATE;
};

// Convert database USD amount into selected display currency.
// This function never modifies the original database amount.

const convertOrderAmount = (amount, order, selectedCurrency) => {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount)) {
    return null;
  }

  if (selectedCurrency === "INR") {
    const exchangeRate = getOrderExchangeRate(order);

    return numericAmount * exchangeRate;
  }

  return numericAmount;
};

// Display order amount according to selected currency.

const formatOrderAmount = (amount, order, selectedCurrency) => {
  const convertedAmount = convertOrderAmount(amount, order, selectedCurrency);

  if (convertedAmount === null) {
    return "N/A";
  }

  return formatCurrency(convertedAmount, selectedCurrency);
};

// Actual payment amount received from payment gateway.

const getPaymentAmount = (order) => {
  const paymentDetails = order.paymentDetails || {};

  if (paymentDetails.amount == null) {
    return null;
  }

  const amount = Number(paymentDetails.amount);

  if (!Number.isFinite(amount)) {
    return null;
  }

  // Razorpay stores the payment amount in paise.
  if (
    paymentDetails.gateway?.toLowerCase() === "razorpay" ||
    order.paymentMethod?.toLowerCase() === "razorpay"
  ) {
    return amount / 100;
  }

  return amount;
};

// ================= STATUS ICON =================

const StatusIcon = ({ type, className = "h-4 w-4" }) => {
  const commonProps = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    viewBox: "0 0 24 24",
  };

  switch (type) {
    case "clock":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "truck":
      return (
        <svg {...commonProps}>
          <path d="M3 6h11v12H3z" />
          <path d="M14 10h4l3 3v5h-7z" />
          <circle cx="7.5" cy="18" r="1.5" />
          <circle cx="17.5" cy="18" r="1.5" />
        </svg>
      );

    case "check":
      return (
        <svg {...commonProps}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "close":
      return (
        <svg {...commonProps}>
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      );

    default:
      return null;
  }
};

// ================= CUSTOM STATUS DROPDOWN =================

const CustomStatusDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);

  const dropdownId = useId();

  const selectedOption =
    statusOptions.find((option) => option.value === value) || statusOptions[0];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const openDropdown = () => {
    const selectedIndex = statusOptions.findIndex(
      (option) => option.value === value,
    );

    const index = selectedIndex >= 0 ? selectedIndex : 0;

    setActiveIndex(index);
    setIsOpen(true);

    requestAnimationFrame(() => {
      optionRefs.current[index]?.focus();
    });
  };

  const selectStatus = (status) => {
    onChange(status);
    setIsOpen(false);

    requestAnimationFrame(() => {
      buttonRef.current?.focus();
    });
  };

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "ArrowDown"
      ) {
        event.preventDefault();
        openDropdown();
      }

      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex = (activeIndex + 1) % statusOptions.length;

      setActiveIndex(nextIndex);
      optionRefs.current[nextIndex]?.focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      const previousIndex =
        (activeIndex - 1 + statusOptions.length) % statusOptions.length;

      setActiveIndex(previousIndex);
      optionRefs.current[previousIndex]?.focus();
    }

    if (event.key === "Home") {
      event.preventDefault();

      setActiveIndex(0);
      optionRefs.current[0]?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();

      const lastIndex = statusOptions.length - 1;

      setActiveIndex(lastIndex);
      optionRefs.current[lastIndex]?.focus();
    }

    if (event.key === "Escape") {
      event.preventDefault();

      setIsOpen(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <div ref={dropdownRef} className="relative inline-block w-[190px]">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={dropdownId}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openDropdown();
          }
        }}
        onKeyDown={handleKeyDown}
        className={`
          group flex w-full items-center justify-between
          rounded-xl border px-3 py-2.5
          text-left shadow-sm
          transition-all duration-200
          hover:shadow-md
          focus:outline-none focus:ring-4 focus:ring-violet-100
          ${selectedOption.bg}
          ${selectedOption.border}
        `}
      >
        <span className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 rounded-full ${selectedOption.dot}`} />

          <span className={`text-xs font-bold ${selectedOption.color}`}>
            {selectedOption.label}
          </span>
        </span>

        <svg
          className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m6 9 6 6 6-6"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[230px] overflow-hidden rounded-2xl border border-violet-100 bg-white p-2 shadow-xl shadow-violet-200/60 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="mb-2 border-b border-slate-100 px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Update Order Status
            </p>
          </div>

          <div id={dropdownId} role="listbox" aria-label="Order status">
            {statusOptions.map((option, index) => {
              const isSelected = value === option.value;
              const isActive = activeIndex === index;

              return (
                <button
                  key={option.value}
                  ref={(element) => {
                    optionRefs.current[index] = element;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectStatus(option.value)}
                  onFocus={() => setActiveIndex(index)}
                  onKeyDown={(event) => {
                    handleKeyDown(event);

                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectStatus(option.value);
                    }
                  }}
                  className={`
                    mb-1 flex w-full items-center gap-3
                    rounded-xl px-3 py-3 text-left
                    transition-all duration-150
                    ${
                      isSelected
                        ? `${option.bg} ${option.border} border`
                        : "border border-transparent hover:bg-violet-50"
                    }
                    ${isActive ? "ring-2 ring-violet-200" : ""}
                  `}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${option.bg} ${option.color}`}
                  >
                    <StatusIcon type={option.icon} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className={`block text-xs font-bold ${option.color}`}>
                      {option.label}
                    </span>

                    <span className="mt-0.5 block text-[10px] text-slate-400">
                      {option.description}
                    </span>
                  </span>

                  {isSelected && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white">
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ================= DETAIL FIELD =================

const DetailField = ({ label, value, className = "" }) => (
  <div className={`min-w-0 ${className}`}>
    <p className="text-xs font-medium text-slate-400">{label}</p>

    <p className="mt-1 break-words text-sm font-semibold text-slate-800">
      {value || "Not available"}
    </p>
  </div>
);

// ================= ORDER DETAILS MODAL =================

const OrderDetailsModal = ({ order, onClose, selectedCurrency }) => {
  const modalRef = useRef(null);

  const paymentDetails = order.paymentDetails || {};
  const shippingAddress = order.shippingAddress || {};

  const paymentCurrency =
    order.paymentCurrency || paymentDetails.currency || "USD";

  const chargedAmount = getPaymentAmount(order);

  const paymentMethod = order.paymentMethod || "Not available";

  const isPaid = Boolean(order.isPaid);

  const customerName = order.user?.name || "Guest Customer";

  const customerEmail = order.user?.email || "Not available";

  const addressParts = [
    shippingAddress.address,
    shippingAddress.city,
    shippingAddress.postalCode,
    shippingAddress.country,
  ].filter(Boolean);

  // Lock background scrolling and handle Escape key.

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Focus modal when it opens.

  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  const modalContent = (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#f8f7fc] shadow-2xl outline-none sm:rounded-3xl"
      >
        {/* Modal Header */}

        <div className="flex shrink-0 items-center justify-between border-b border-violet-100 bg-white px-5 py-5 sm:px-7">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-violet-500" />

              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-600">
                AUREN / ORDER DETAILS
              </p>
            </div>

            <h2
              id="order-details-title"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Order Information
            </h2>

            <p className="mt-1 max-w-[230px] truncate text-xs text-slate-400 sm:max-w-md">
              Order ID: #{order._id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m18 6-12 12M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Modal Content */}

        <div className="overflow-y-auto p-4 sm:p-7">
          {/* Order Summary */}

          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Selected Currency Order Total */}

            <div className="rounded-2xl border border-violet-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-400">Order Total</p>

              <h3 className="mt-2 text-2xl font-bold text-violet-700">
                {formatOrderAmount(order.totalPrice, order, selectedCurrency)}
              </h3>

              <p className="mt-1 text-[10px] text-slate-400">
                Display currency: {selectedCurrency}
              </p>
            </div>

            {/* Actual Payment */}

            <div className="rounded-2xl border border-emerald-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-400">
                Actual Payment
              </p>

              <h3 className="mt-2 text-2xl font-bold text-emerald-700">
                {chargedAmount !== null
                  ? formatCurrency(chargedAmount, paymentCurrency)
                  : "Not available"}
              </h3>

              <p className="mt-1 text-[10px] text-slate-400">
                Actual amount charged by payment gateway
              </p>
            </div>

            {/* Order Status */}

            <div className="rounded-2xl border border-amber-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-400">Order Status</p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-sm font-bold text-violet-700">
                <span className="h-2 w-2 rounded-full bg-violet-500" />

                {order.status || "Processing"}
              </div>

              <p className="mt-2 text-[10px] text-slate-400">
                Current delivery status
              </p>
            </div>
          </div>

          {/* Customer & Order Information */}

          <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Customer Information */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Customer Information
                  </h3>

                  <p className="text-xs text-slate-400">
                    Customer account details
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Customer Name" value={customerName} />

                <DetailField label="Email Address" value={customerEmail} />

                <DetailField
                  label="Mobile Number"
                  value={
                    shippingAddress.phone ||
                    order.user?.phone ||
                    order.user?.mobile ||
                    "Not provided"
                  }
                />

                <DetailField
                  label="Customer ID"
                  value={order.user?._id || "Not available"}
                />
              </div>
            </section>

            {/* Order Information */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Order Information
                  </h3>

                  <p className="text-xs text-slate-400">
                    Order reference and timeline
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField
                  label="Order Date"
                  value={formatDate(order.createdAt)}
                />

                <DetailField
                  label="Payment Date"
                  value={formatDate(order.paidAt)}
                />

                <DetailField
                  label="Delivery Date"
                  value={formatDate(order.deliveredAt)}
                />

                <DetailField
                  label="Total Items"
                  value={order.orderItems?.reduce(
                    (total, item) => total + Number(item.quantity || 0),
                    0,
                  )}
                />
              </div>
            </section>
          </div>

          {/* Shipping Address */}

          <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M12 21s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11Z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Shipping Address
                </h3>

                <p className="text-xs text-slate-400">
                  Customer delivery location
                </p>
              </div>
            </div>

            {addressParts.length > 0 ? (
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-semibold leading-7 text-slate-700">
                  {addressParts.join(", ")}
                </p>

                {shippingAddress.phone && (
                  <p className="mt-2 text-xs text-slate-500">
                    Phone: {shippingAddress.phone}
                  </p>
                )}
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-400">
                Shipping address not available.
              </p>
            )}
          </section>

          {/* Product Details */}

          <section className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Ordered Products
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Complete product and pricing information
                  </p>
                </div>

                <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-700">
                  {order.orderItems?.length || 0} Products
                </span>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {order.orderItems?.length > 0 ? (
                order.orderItems.map((item, index) => {
                  const itemSubtotal =
                    Number(item.price || 0) * Number(item.quantity || 0);

                  return (
                    <div
                      key={item._id || item.productId || index}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name || "Product"}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xs text-slate-400">
                              No Image
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-slate-800">
                            {item.name || "Unnamed Product"}
                          </h4>

                          <p className="mt-1 text-xs text-slate-400">
                            Product ID: {item.productId || "N/A"}
                          </p>

                          <p className="mt-1 text-xs font-semibold text-violet-600">
                            {formatOrderAmount(
                              item.price,
                              order,
                              selectedCurrency,
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                        <DetailField label="Size" value={item.size || "N/A"} />

                        <DetailField
                          label="Color"
                          value={item.color || "N/A"}
                        />

                        <DetailField
                          label="Quantity"
                          value={item.quantity || 0}
                        />

                        <DetailField
                          label="Subtotal"
                          value={formatOrderAmount(
                            itemSubtotal,
                            order,
                            selectedCurrency,
                          )}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="p-6 text-center text-sm text-slate-400">
                  No product details available.
                </p>
              )}
            </div>
          </section>

          {/* Payment Information */}

          <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    strokeWidth="1.8"
                  />

                  <path d="M3 10h18M7 15h3" strokeWidth="1.8" />
                </svg>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Payment Information
                </h3>

                <p className="text-xs text-slate-400">
                  Payment gateway and transaction details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <DetailField label="Payment Method" value={paymentMethod} />

              <DetailField
                label="Payment Status"
                value={order.paymentStatus || (isPaid ? "Paid" : "Pending")}
              />

              <DetailField label="Payment Currency" value={paymentCurrency} />

              <DetailField
                label="Payment Gateway"
                value={paymentDetails.gateway || paymentMethod}
              />

              <DetailField
                label="Razorpay Order ID"
                value={order.razorpayOrderId || paymentDetails.orderId}
              />

              <DetailField
                label="Razorpay Payment ID"
                value={order.razorpayPaymentId || paymentDetails.paymentId}
              />

              <DetailField
                label="Transaction ID"
                value={
                  paymentDetails.transactionId ||
                  paymentDetails.paymentId ||
                  order.razorpayPaymentId
                }
              />

              <DetailField
                label="Payment Gateway Status"
                value={paymentDetails.status}
              />

              <DetailField
                label="Payment Method Type"
                value={paymentDetails.method}
              />

              <DetailField
                label="Exchange Rate"
                value={
                  order.exchangeRate
                    ? `1 USD = ${order.exchangeRate} INR`
                    : "Default: 1 USD = 90 INR"
                }
              />

              <DetailField
                label="Payment Captured At"
                value={formatDate(paymentDetails.capturedAt)}
              />

              <DetailField label="Paid" value={isPaid ? "Yes" : "No"} />
            </div>
          </section>

          {/* Final Amount */}

          <section className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-50 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Order Payment Summary
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Database order amount remains stored in USD.
                </p>

                <p className="mt-1 text-xs text-violet-600">
                  Currently displaying in {selectedCurrency}.
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-slate-500">
                  Order Total
                </p>

                <p className="mt-1 text-2xl font-bold text-violet-700">
                  {formatOrderAmount(order.totalPrice, order, selectedCurrency)}
                </p>

                {chargedAmount !== null && (
                  <p className="mt-1 text-xs font-semibold text-emerald-700">
                    Actual Charged:{" "}
                    {formatCurrency(chargedAmount, paymentCurrency)}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Modal Footer */}

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-violet-100 bg-white px-5 py-4 sm:px-7">
          <p className="text-xs text-slate-400">AUREN Admin Dashboard</p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );

  // IMPORTANT:
  // Render modal directly inside document.body.
  // This prevents sidebar and parent layout from clipping the modal.

  return createPortal(modalContent, document.body);
};

// ================= MAIN ORDER MANAGEMENT =================

const OrderManagement = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchOrderId, setSearchOrderId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const { user } = useSelector((state) => state.auth);

  const { orders, loading, error } = useSelector((state) => state.adminOrders);

  // Get selected currency from CurrencyContext.

  const currencyContext = useCurrency();

  const currencyFromContext = currencyContext?.currency;

  const selectedCurrency =
    currencyFromContext === "INR" || currencyFromContext === "USD"
      ? currencyFromContext
      : localStorage.getItem("currency") === "INR"
        ? "INR"
        : "USD";

  // Admin authentication and order fetching.

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    } else {
      dispatch(fetchAllOrders());
    }
  }, [dispatch, user, navigate]);

  // Update order status.

  const handleStatusChange = (orderId, status) => {
    dispatch(
      updateOrderStatus({
        id: orderId,
        status,
      }),
    );
  };

  // Close modal.

  const closeOrderModal = useCallback(() => {
    setSelectedOrder(null);
  }, []);

  // Filter orders.

  const filteredOrders = (orders || []).filter((order) =>
    String(order._id || "")
      .toLowerCase()
      .includes(searchOrderId.trim().toLowerCase()),
  );

  // Loading State.

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eeedf6]">
        <div className="flex flex-col items-center">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 rounded-full border-4 border-violet-100" />

            <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-violet-600" />
          </div>

          <p className="mt-5 text-sm font-semibold text-slate-700">
            Loading orders...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Please wait while we fetch your orders.
          </p>
        </div>
      </div>
    );
  }

  // Error State.

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#eeedf6] px-5">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M12 9v4m0 4h.01M10.3 3.9 2.7 17.1A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z"
              />
            </svg>
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-800">
            Unable to Load Orders
          </h3>

          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            onClick={() => dispatch(fetchAllOrders())}
            className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:shadow-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eeedf6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        {/* ================= PAGE HEADER ================= */}

        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-500" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
              AUREN / ADMIN PANEL
            </p>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Order Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Monitor customer orders and manage their delivery status.
          </p>
        </div>

        {/* ================= SUMMARY CARDS ================= */}

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Total Orders */}

          <div className="relative overflow-hidden rounded-2xl border border-violet-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-violet-100/70 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Orders
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {orders?.length || 0}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  All customer orders
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-lg shadow-violet-200">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-8 8h6m-6 4h6"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Processing Orders */}

          <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-amber-100/70 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Processing Orders
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {orders?.filter((order) => order.status === "Processing")
                    .length || 0}
                </h2>

                <p className="mt-1 text-xs text-slate-400">Awaiting dispatch</p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-200">
                <StatusIcon type="clock" className="h-7 w-7" />
              </div>
            </div>
          </div>

          {/* Delivered Orders */}

          <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-emerald-100/70 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Delivered Orders
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {orders?.filter((order) => order.status === "Delivered")
                    .length || 0}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Successfully completed
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-lg shadow-emerald-200">
                <StatusIcon type="check" className="h-7 w-7" />
              </div>
            </div>
          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div className="overflow-hidden rounded-2xl border border-violet-200 bg-white shadow-md shadow-violet-100/50">
          {/* Search Header */}

          <div className="border-b border-violet-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">All Orders</h2>

                <p className="mt-1 text-sm text-slate-500">
                  Track and update customer order status.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Order Overview
              </div>
            </div>

            {/* Search Bar */}

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <svg
                  className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="7" strokeWidth="1.8" />

                  <path
                    strokeLinecap="round"
                    strokeWidth="1.8"
                    d="m16 16 4 4"
                  />
                </svg>

                <input
                  type="text"
                  placeholder="Search order by Order ID..."
                  value={searchOrderId}
                  onChange={(event) => setSearchOrderId(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition duration-200 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                />
              </div>

              {searchOrderId && (
                <button
                  type="button"
                  onClick={() => setSearchOrderId("")}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Clear Search
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-slate-500">
                {searchOrderId
                  ? `${filteredOrders.length} matching order(s) found`
                  : `Total Orders: ${orders?.length || 0}`}
              </p>

              {searchOrderId && (
                <span className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                  Search: {searchOrderId}
                </span>
              )}
            </div>
          </div>

          {/* ================= ORDERS TABLE ================= */}

          <div className="w-full overflow-x-hidden bg-white">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-violet-200 bg-[#eeecfb]">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                    Order ID
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                    Customer
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                    Total Price ({selectedCurrency})
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-violet-800">
                    Status
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-violet-800">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order, index) => (
                    <tr
                      key={order._id}
                      onClick={() => setSelectedOrder(order)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();

                          setSelectedOrder(order);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`View details for order ${order._id}`}
                      className={`
                        group cursor-pointer border-b border-slate-200
                        transition-all duration-200
                        ${index % 2 === 0 ? "bg-white" : "bg-[#f7f6ff]"}
                        hover:bg-violet-100/70
                        hover:shadow-[inset_4px_0_0_#7c3aed]
                        focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-400
                      `}
                    >
                      {/* Order ID */}

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-600">
                            <svg
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.8"
                                d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"
                              />
                            </svg>
                          </div>

                          <div className="min-w-0">
                            <p className="max-w-[220px] truncate text-sm font-bold text-slate-800 transition group-hover:text-violet-700">
                              #{order._id}
                            </p>

                            <p className="mt-1 text-xs text-violet-500">
                              Click to view details
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Customer */}

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-indigo-100 text-sm font-bold uppercase text-violet-700">
                            {order.user?.name?.charAt(0) || "U"}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {order.user?.name || "N/A"}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              Customer
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Total Price - Selected Currency */}

                      <td className="px-6 py-5">
                        <span className="text-sm font-bold text-slate-800">
                          {formatOrderAmount(
                            order.totalPrice,
                            order,
                            selectedCurrency,
                          )}
                        </span>
                      </td>

                      {/* Custom Status Dropdown */}

                      <td
                        className="px-6 py-5"
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                      >
                        <CustomStatusDropdown
                          value={order.status}
                          onChange={(status) =>
                            handleStatusChange(order._id, status)
                          }
                        />
                      </td>

                      {/* Actions */}

                      <td className="px-6 py-5">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();

                              handleStatusChange(order._id, "Delivered");
                            }}
                            disabled={order.status === "Delivered"}
                            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition duration-200 ${
                              order.status === "Delivered"
                                ? "cursor-not-allowed border border-emerald-200 bg-emerald-50 text-emerald-600"
                                : "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-100 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-200"
                            }`}
                          >
                            <StatusIcon type="check" className="h-4 w-4" />

                            {order.status === "Delivered"
                              ? "Delivered"
                              : "Mark as Delivered"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-20 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
                        <svg
                          className="h-8 w-8"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.7"
                            d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2"
                          />
                        </svg>
                      </div>

                      <h3 className="mt-5 text-base font-bold text-slate-800">
                        {searchOrderId
                          ? "No matching orders found"
                          : "No orders available"}
                      </h3>

                      <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                        {searchOrderId
                          ? "Try searching with a different Order ID."
                          : "There are currently no customer orders to display."}
                      </p>

                      {searchOrderId && (
                        <button
                          type="button"
                          onClick={() => setSearchOrderId("")}
                          className="mt-5 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
                        >
                          Clear Search
                        </button>
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ================= TABLE FOOTER ================= */}

          <div className="flex flex-col justify-between gap-3 border-t border-violet-200 bg-[#f2f0fb] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-xs font-medium text-slate-500">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {filteredOrders.length}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {orders?.length || 0}
              </span>{" "}
              orders
            </p>

            <p className="text-xs font-medium text-violet-600">
              AUREN Order Management
            </p>
          </div>
        </div>

        {/* ================= BOTTOM NOTE ================= */}

        <div className="mt-5 flex flex-col items-start justify-between gap-2 px-1 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">AUREN Admin Dashboard</p>

          <p className="text-xs font-medium text-slate-400">
            Order & Delivery Management
          </p>
        </div>
      </div>

      {/* ================= ORDER DETAILS MODAL ================= */}

      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={closeOrderModal}
          selectedCurrency={selectedCurrency}
        />
      )}
    </div>
  );
};

export default OrderManagement;
