import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import {
  FiPackage,
  FiCalendar,
  FiMapPin,
  FiCreditCard,
  FiTruck,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiShield,
  FiShoppingBag,
  FiBox,
} from "react-icons/fi";

import { fetchOrderDetails } from "../redux/slices/orderSlice";
import { useCurrency } from "../context/CurrencyContext";

const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { orderDetails, loading, error } = useSelector((state) => state.orders);

  const { currency } = useCurrency();

  useEffect(() => {
    dispatch(fetchOrderDetails(id));
  }, [dispatch, id]);

  // USD to INR conversion (Fixed rate: 1 USD = 90 INR)
  const formatPrice = (price) => {
    const exchangeRate = 90;
    const numericPrice = Number(price) || 0;

    const convertedPrice =
      currency === "INR" ? numericPrice * exchangeRate : numericPrice;

    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency: currency === "INR" ? "INR" : "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(convertedPrice);
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const paymentStatus = orderDetails?.isPaid ? "Paid" : "Pending";

  const orderStatus = orderDetails?.status || "Processing";

  const getOrderStatusStyle = (status) => {
    if (status === "Delivered") {
      return {
        className: "bg-green-50 text-green-700 border-green-200",
        icon: <FiCheckCircle />,
      };
    }

    if (status === "Cancelled") {
      return {
        className: "bg-red-50 text-red-700 border-red-200",
        icon: <FiXCircle />,
      };
    }

    if (status === "Shipped") {
      return {
        className: "bg-blue-50 text-blue-700 border-blue-200",
        icon: <FiTruck />,
      };
    }

    return {
      className: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <FiClock />,
    };
  };

  const getPaymentStatusStyle = (isPaid) => {
    return isPaid
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-amber-50 text-amber-700 border-amber-200";
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="rounded-3xl border border-indigo-100 bg-white p-10 text-center shadow-xl shadow-indigo-100/40">
          <div className="mx-auto mb-5 h-14 w-14 animate-spin rounded-full border-4 border-indigo-100 border-t-violet-600" />

          <h2 className="font-bold text-gray-800">Loading Order Details</h2>

          <p className="mt-2 text-sm text-gray-400">
            Please wait while we retrieve your order.
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/30">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <FiXCircle className="text-3xl" />
          </div>

          <h2 className="text-xl font-extrabold text-gray-800">
            Unable to Load Order
          </h2>

          <p className="mt-3 text-sm text-red-500">{error}</p>

          <Link
            to="/my-orders"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1"
          >
            <FiArrowLeft />
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  // Order Not Found
  if (!orderDetails) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="rounded-3xl border border-indigo-100 bg-white p-10 text-center shadow-xl shadow-indigo-100/30">
          <FiPackage className="mx-auto mb-4 text-4xl text-indigo-500" />

          <h2 className="text-xl font-extrabold text-gray-800">
            No Order Details Found
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            We couldn't find the requested order.
          </p>

          <Link
            to="/my-orders"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white"
          >
            <FiArrowLeft />
            Back to My Orders
          </Link>
        </div>
      </div>
    );
  }

  const shippingAddress = orderDetails.shippingAddress || {};

  const orderItems = orderDetails.orderItems || [];

  const totalItems = orderItems.reduce(
    (total, item) => total + (Number(item.quantity) || 0),
    0,
  );

  const statusStyle = getOrderStatusStyle(orderStatus);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8f7ff] px-4 py-10 sm:px-6 lg:py-14">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          to="/my-orders"
          className="group mb-7 inline-flex items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition-all hover:border-indigo-200 hover:text-indigo-600 hover:shadow-md"
        >
          <FiArrowLeft className="transition-transform group-hover:-translate-x-1" />
          Back to My Orders
        </Link>

        {/* Page Heading */}
        <div className="mb-9">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm">
            <FiPackage className="text-indigo-600" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
              AUREN Order Information
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Order{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              Details
            </span>
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Review your purchase, payment and delivery information.
          </p>
        </div>

        {/* Main Order Card */}
        <div className="overflow-hidden rounded-3xl border border-indigo-100/80 bg-white shadow-[0_15px_55px_rgba(79,70,229,0.08)]">
          {/* Gradient Header */}
          <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-7 sm:px-8">
            <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

            <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-100">
                  ORDER IDENTIFICATION
                </p>

                <h2 className="break-all text-lg font-extrabold text-white sm:text-xl">
                  #{orderDetails._id}
                </h2>

                <p className="mt-2 text-xs text-indigo-100">
                  Placed on {formatDate(orderDetails.createdAt)}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${getPaymentStatusStyle(
                    orderDetails.isPaid,
                  )}`}
                >
                  {orderDetails.isPaid ? <FiCheckCircle /> : <FiClock />}

                  {paymentStatus}
                </span>

                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${statusStyle.className}`}
                >
                  {statusStyle.icon}
                  {orderStatus}
                </span>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-8">
            {/* Order Overview */}
            <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <FiCalendar className="text-lg" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Order Date
                </p>

                <p className="mt-2 text-sm font-extrabold text-gray-800">
                  {formatDate(orderDetails.createdAt)}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {formatTime(orderDetails.createdAt)}
                </p>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/80 to-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm">
                  <FiShoppingBag className="text-lg" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Total Products
                </p>

                <p className="mt-2 text-sm font-extrabold text-gray-800">
                  {orderItems.length} Products
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {totalItems} Total Items
                </p>
              </div>

              <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50/80 to-white p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-pink-600 shadow-sm">
                  <FiCreditCard className="text-lg" />
                </div>

                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Order Amount
                </p>

                <p className="mt-2 text-lg font-extrabold text-indigo-700">
                  {formatPrice(orderDetails.totalPrice)}
                </p>

                <p className="mt-1 text-xs text-gray-400">Total order value</p>
              </div>
            </div>

            {/* Payment and Shipping */}
            <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Payment Information */}
              <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm transition hover:shadow-lg hover:shadow-indigo-100/40 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200">
                    <FiCreditCard className="text-xl" />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-gray-800">
                      Payment Information
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      Your transaction details
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3">
                    <span className="text-sm text-gray-500">
                      Payment Method
                    </span>

                    <span className="text-sm font-bold text-gray-800">
                      {orderDetails.paymentMethod || "Not available"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-500">
                      Payment Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        orderDetails.isPaid
                          ? "bg-green-50 text-green-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
                  <FiShield className="text-green-500" />
                  Secure Payment Information
                </div>
              </div>

              {/* Shipping Information */}
              <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition hover:shadow-lg hover:shadow-violet-100/40 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md shadow-violet-200">
                    <FiMapPin className="text-xl" />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-gray-800">
                      Shipping Information
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      Your delivery destination
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-bold text-gray-800">
                    {[shippingAddress.firstName, shippingAddress.lastName]
                      .filter(Boolean)
                      .join(" ")}
                  </p>

                  <p className="text-sm leading-6 text-gray-500">
                    {shippingAddress.address || "Address unavailable"}
                  </p>

                  <p className="text-sm text-gray-500">
                    {[shippingAddress.city, shippingAddress.postalCode]
                      .filter(Boolean)
                      .join(", ")}
                  </p>

                  <p className="text-sm text-gray-500">
                    {shippingAddress.country}
                  </p>

                  {orderDetails.shippingMethod && (
                    <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
                      <FiTruck className="text-violet-500" />
                      {orderDetails.shippingMethod}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Products Section */}
            <div className="mb-9">
              <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900">
                    Ordered Products
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    Complete list of items in this order
                  </p>
                </div>

                <span className="w-fit rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
                  {totalItems} Items
                </span>
              </div>

              <div className="space-y-4">
                {orderItems.map((item, index) => (
                  <div
                    key={item._id || item.productId || index}
                    className="group flex flex-col gap-4 rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-white to-violet-50/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-indigo-100/50 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                  >
                    {/* Product Image */}
                    <div className="flex items-center gap-4">
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 sm:h-28 sm:w-24">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-indigo-300">
                            <FiBox className="text-3xl" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 sm:hidden">
                        <Link
                          to={`/product/${item.productId}`}
                          onClick={(e) => e.stopPropagation()}
                          className="line-clamp-2 text-sm font-bold text-gray-800 hover:text-indigo-600"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-2 text-xs text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    {/* Product Name */}
                    <div className="hidden min-w-0 flex-1 sm:block">
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={(e) => e.stopPropagation()}
                        className="line-clamp-2 text-sm font-extrabold text-gray-800 transition-colors hover:text-indigo-600 sm:text-base"
                      >
                        {item.name}
                      </Link>

                      <p className="mt-2 text-xs text-gray-400">
                        Product #{item.productId}
                      </p>
                    </div>

                    {/* Unit Price */}
                    <div className="flex items-center justify-between gap-3 sm:block sm:w-28 sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Unit Price
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-700">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between gap-3 sm:block sm:w-20 sm:text-center">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Quantity
                      </p>

                      <span className="mt-1 inline-flex min-w-10 items-center justify-center rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-bold text-indigo-700">
                        {item.quantity}
                      </span>
                    </div>

                    {/* Item Total */}
                    <div className="flex items-center justify-between border-t border-dashed border-indigo-100 pt-3 sm:block sm:w-32 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0 sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Item Total
                      </p>

                      <p className="mt-1 text-base font-extrabold text-indigo-700">
                        {formatPrice(
                          Number(item.price) * Number(item.quantity),
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="mb-8 flex justify-end">
              <div className="w-full max-w-md rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-pink-50/50 p-5 sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <FiShoppingBag className="text-indigo-600" />

                  <h3 className="font-extrabold text-gray-800">
                    Order Summary
                  </h3>
                </div>

                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-gray-500">Total Products</span>

                  <span className="font-bold text-gray-800">{totalItems}</span>
                </div>

                <div className="mb-5 flex items-center justify-between border-t border-indigo-100 pt-5">
                  <span className="font-extrabold text-gray-900">
                    Order Total
                  </span>

                  <span className="text-2xl font-extrabold text-transparent bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-600 bg-clip-text">
                    {formatPrice(orderDetails.totalPrice)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <FiShield className="text-green-500" />
                  Your order information is securely maintained.
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex flex-col gap-3 border-t border-indigo-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/my-orders"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-6 py-3 text-sm font-bold text-indigo-700 transition-all hover:border-indigo-400 hover:bg-indigo-50"
              >
                <FiArrowLeft />
                Back to My Orders
              </Link>

              <Link
                to="/"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Continue Shopping
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
