import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import {
  FiUser,
  FiMapPin,
  FiPhone,
  FiMail,
  FiShoppingBag,
  FiShield,
  FiArrowRight,
  FiTruck,
  FiCreditCard,
} from "react-icons/fi";

import RazorpayButton from "./RazorpayButton";

import { createCheckout } from "../../redux/slices/checkoutSlice";
import { clearCart } from "../../redux/slices/cartSlice";
import { useCurrency } from "../../context/CurrencyContext";

const CheckOut = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cart, loading, error } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const { currency } = useCurrency();

  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  const [checkOutId, setCheckOutId] = useState(null);
  const [checkoutError, setCheckoutError] = useState("");

  // Currency conversion and formatting
  const formatPrice = (price) => {
    const exchangeRate = 90;
    const numericPrice = Number(price) || 0;

    const convertedPrice =
      currency === "INR" ? numericPrice * exchangeRate : numericPrice;

    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency: currency === "INR" ? "INR" : "USD",
      maximumFractionDigits: 2,
    }).format(convertedPrice);
  };

  // Handle shipping address changes
  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setShippingAddress((previousAddress) => ({
      ...previousAddress,
      [name]: value,
    }));
  };

  // Create Checkout
  const handleCreateCheckOut = async (e) => {
    e.preventDefault();

    if (!cart?.products?.length) return;

    setCheckoutError("");

    try {
      const result = await dispatch(
        createCheckout({
          checkoutItems: cart.products,
          shippingAddress,
          paymentMethod: "Razorpay",
          // Database and checkout amount remain in USD
          totalPrice: cart.totalPrice,
        }),
      ).unwrap();

      if (result?._id) {
        setCheckOutId(result._id);
      }
    } catch (error) {
      console.error("Checkout creation failed:", error);

      setCheckoutError(
        typeof error === "string"
          ? error
          : "Unable to create checkout. Please try again.",
      );
    }
  };

  // Razorpay Payment Success
  const handleRazorpaySuccess = async (details) => {
    try {
      console.log("Razorpay payment verified successfully:", details);

      // Razorpay backend has already verified and marked checkout as paid.
      // Directly finalize the checkout.
      await handleFinalizeCheckout(checkOutId);
    } catch (error) {
      console.error("Razorpay payment finalization failed:", error);

      setCheckoutError(
        error.response?.data?.message ||
          "Payment was successful, but order finalization failed. Please contact support.",
      );
    }
  };

  // Finalize Checkout
  const handleFinalizeCheckout = async (checkoutId) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkoutId}/finalize`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        },
      );

      // Clear Redux cart after successful order creation
      dispatch(clearCart());

      // Navigate to order confirmation
      navigate("/order-confirmation", {
        state: {
          orderId: response.data._id,
        },
      });
    } catch (error) {
      console.error(
        "Error finalizing checkout:",
        error.response?.data || error.message,
      );

      setCheckoutError(
        error.response?.data?.message ||
          "Order finalization failed. Please contact support.",
      );
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="rounded-3xl border border-indigo-100 bg-white p-10 text-center shadow-xl shadow-indigo-100/40">
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-violet-600" />

          <p className="font-semibold text-gray-700">
            Preparing your checkout...
          </p>

          <p className="mt-1 text-sm text-gray-400">
            Please wait a moment.
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/30">
          <h2 className="text-xl font-bold text-gray-800">
            Something went wrong
          </h2>

          <p className="mt-2 text-sm text-red-500">{error}</p>

          <button
            type="button"
            onClick={() => navigate("/cart")}
            className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-indigo-200"
          >
            Return to Cart
          </button>
        </div>
      </div>
    );
  }

  // Empty Cart
  if (!cart || !cart.products || cart.products.length === 0) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#f8f7ff] px-4">
        <div className="w-full max-w-md rounded-3xl border border-indigo-100 bg-gradient-to-br from-white to-violet-50 p-10 text-center shadow-xl shadow-indigo-100/40">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-pink-100">
            <FiShoppingBag className="text-3xl text-indigo-600" />
          </div>

          <h2 className="text-2xl font-extrabold text-gray-800">
            Your Cart is Empty
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            You haven't added any products to your shopping bag yet.
          </p>

          <button
            type="button"
            onClick={() => navigate("/collections/all")}
            className="mt-7 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Collection
          </button>
        </div>
      </div>
    );
  }

  const totalItems = cart.products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  // Reusable input styling
  const inputClass =
    "mt-2 w-full rounded-xl border border-indigo-100 bg-white/80 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 hover:border-violet-200 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100";

  const labelClass = "text-sm font-semibold text-gray-700";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8f7ff] px-4 py-8 sm:px-6 lg:py-12">
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Checkout Heading */}
        <div className="mb-9 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 shadow-sm">
            <FiShield className="text-indigo-600" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
              Secure Shopping Experience
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Complete Your{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              Order
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            You're just a few steps away from your new favourites. Enter your
            delivery details and complete your purchase.
          </p>

          {/* Checkout Steps */}
          <div className="mx-auto mt-7 flex max-w-md items-center justify-center">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-xs font-bold text-white shadow-md shadow-indigo-200">
                1
              </span>

              <span className="text-xs font-bold text-indigo-700">
                Delivery
              </span>
            </div>

            <div className="mx-3 h-px flex-1 bg-gradient-to-r from-indigo-300 to-violet-200" />

            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  checkOutId
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white"
                    : "border border-indigo-200 bg-white text-indigo-400"
                }`}
              >
                2
              </span>

              <span
                className={`text-xs font-bold ${
                  checkOutId ? "text-indigo-700" : "text-gray-400"
                }`}
              >
                Payment
              </span>
            </div>
          </div>
        </div>

        {/* Main Checkout Layout */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          {/* LEFT SECTION - Delivery Form */}
          <div className="overflow-hidden rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-white to-violet-50/60 shadow-[0_10px_45px_rgba(79,70,229,0.08)]">
            {/* Form Header */}
            <div className="relative overflow-hidden border-b border-indigo-100/70 bg-gradient-to-r from-indigo-50 via-violet-50 to-pink-50 px-6 py-6 sm:px-8">
              <div className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-violet-200/40 blur-3xl" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200">
                  <FiMapPin className="text-xl" />
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-gray-900">
                    Delivery Information
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Where should we deliver your order?
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8">
              <form onSubmit={handleCreateCheckOut}>
                {/* Contact Details */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-2">
                    <FiUser className="text-indigo-600" />

                    <h3 className="text-base font-bold text-gray-800">
                      Contact Details
                    </h3>
                  </div>

                  <div className="rounded-2xl border border-indigo-100 bg-white/80 p-4">
                    <label className={labelClass}>Email Address</label>

                    <div className="relative mt-2">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" />

                      <input
                        type="email"
                        value={user ? user.email : ""}
                        className={`${inputClass} mt-0 cursor-not-allowed bg-indigo-50/60 pl-11`}
                        disabled
                      />
                    </div>

                    <p className="mt-2 text-[11px] text-gray-400">
                      Your registered email address is used for order
                      communication.
                    </p>
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-2">
                    <FiTruck className="text-indigo-600" />

                    <h3 className="text-base font-bold text-gray-800">
                      Delivery Address
                    </h3>
                  </div>

                  {/* First Name and Last Name */}
                  <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>First Name</label>

                      <input
                        type="text"
                        name="firstName"
                        placeholder="Enter first name"
                        value={shippingAddress.firstName}
                        onChange={handleAddressChange}
                        className={inputClass}
                        autoComplete="given-name"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Last Name</label>

                      <input
                        type="text"
                        name="lastName"
                        placeholder="Enter last name"
                        value={shippingAddress.lastName}
                        onChange={handleAddressChange}
                        className={inputClass}
                        autoComplete="family-name"
                        required
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mb-4">
                    <label className={labelClass}>Street Address</label>

                    <input
                      type="text"
                      name="address"
                      placeholder="House number, street, area..."
                      value={shippingAddress.address}
                      onChange={handleAddressChange}
                      className={inputClass}
                      autoComplete="street-address"
                      required
                    />
                  </div>

                  {/* City and Postal Code */}
                  <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>City</label>

                      <input
                        type="text"
                        name="city"
                        placeholder="Enter city"
                        value={shippingAddress.city}
                        onChange={handleAddressChange}
                        className={inputClass}
                        autoComplete="address-level2"
                        required
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Postal Code</label>

                      <input
                        type="text"
                        name="postalCode"
                        placeholder="Enter postal code"
                        value={shippingAddress.postalCode}
                        onChange={handleAddressChange}
                        className={inputClass}
                        autoComplete="postal-code"
                        required
                      />
                    </div>
                  </div>

                  {/* Country */}
                  <div className="mb-4">
                    <label className={labelClass}>Country</label>

                    <input
                      type="text"
                      name="country"
                      placeholder="Enter country"
                      value={shippingAddress.country}
                      onChange={handleAddressChange}
                      className={inputClass}
                      autoComplete="country-name"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className={labelClass}>Phone Number</label>

                    <div className="relative mt-2">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400" />

                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        value={shippingAddress.phone}
                        onChange={handleAddressChange}
                        className={`${inputClass} mt-0 pl-11`}
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Checkout Error */}
                {checkoutError && (
                  <div
                    role="alert"
                    className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                  >
                    {checkoutError}
                  </div>
                )}

                {/* Payment Section */}
                <div className="border-t border-indigo-100 pt-6">
                  {!checkOutId ? (
                    <div>
                      <div className="mb-6">
                        <div className="mb-4 flex items-center gap-2">
                          <FiCreditCard className="text-indigo-600" />

                          <h3 className="text-base font-bold text-gray-800">
                            Payment Method
                          </h3>
                        </div>

                        {/* Razorpay Only */}
                        <div className="rounded-2xl border-2 border-indigo-600 bg-indigo-50 p-4 shadow-md shadow-indigo-100">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-bold text-gray-800">
                                Razorpay
                              </h4>

                              <p className="mt-1 text-xs text-gray-500">
                                UPI, Cards, Net Banking & more.
                              </p>
                            </div>

                            <span className="h-5 w-5 rounded-full border-2 border-indigo-600 bg-indigo-600 ring-4 ring-indigo-100" />
                          </div>
                        </div>
                      </div>

                      {/* Continue Button */}
                      <button
                        type="submit"
                        className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-indigo-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-200 active:translate-y-0"
                      >
                        Continue to Payment

                        <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                      {/* Payment Header */}
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600">
                          <FiCreditCard className="text-xl" />
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-800">
                            Razorpay Payment
                          </h3>

                          <p className="mt-1 text-xs text-gray-500">
                            Complete your payment securely using Razorpay.
                          </p>
                        </div>
                      </div>

                      {/* Razorpay Payment */}
                      <RazorpayButton
                        checkoutId={checkOutId}
                        user={user}
                        onSuccess={handleRazorpaySuccess}
                        onError={(err) => {
                          console.error("Razorpay payment error:", err);

                          setCheckoutError(
                            err?.message ||
                              "Razorpay payment failed. Please try again.",
                          );
                        }}
                      />
                    </div>
                  )}
                </div>
              </form>

              {/* Security Note */}
              <div className="mt-6 flex items-center justify-center gap-2 border-t border-indigo-100 pt-5 text-center">
                <FiShield className="shrink-0 text-green-600" />

                <span className="text-[11px] font-medium text-gray-400">
                  Your personal and payment information is protected.
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION - Order Summary */}
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-white to-violet-50/70 shadow-[0_10px_45px_rgba(79,70,229,0.08)]">
              {/* Summary Header */}
              <div className="relative overflow-hidden border-b border-indigo-100/70 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-6">
                <div className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/15 blur-3xl" />

                <div className="relative flex items-center justify-between">
                  <div>
                    <div className="mb-1 flex items-center gap-2 text-indigo-100">
                      <FiShoppingBag />

                      <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                        AUREN
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-white">
                      Order Summary
                    </h2>

                    <p className="mt-1 text-xs text-indigo-100">
                      Review your selected items
                    </p>
                  </div>

                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
                    {totalItems} {totalItems === 1 ? "Item" : "Items"}
                  </span>
                </div>
              </div>

              {/* Products */}
              <div className="max-h-[420px] space-y-4 overflow-y-auto overscroll-contain p-5 sm:p-6">
                {cart.products.map((product, index) => (
                  <div
                    key={`${product.productId}-${product.size}-${product.color}-${index}`}
                    className="group flex gap-4 rounded-2xl border border-indigo-100/70 bg-white/80 p-3 transition-all duration-300 hover:border-violet-200 hover:shadow-md hover:shadow-indigo-100/50"
                  >
                    {/* Product Image */}
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <h3 className="line-clamp-2 text-sm font-bold leading-5 text-gray-800">
                        {product.name}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-md bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-600">
                          Size: {product.size}
                        </span>

                        <span className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-600">
                          Color: {product.color}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-xs text-gray-400">
                          Qty: {product.quantity}
                        </span>

                        <span className="text-sm font-extrabold text-indigo-700">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-indigo-100 bg-gradient-to-br from-indigo-50/60 via-white to-pink-50/50 p-5 sm:p-6">
                <div className="space-y-4">
                  {/* Subtotal */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-bold text-gray-800">
                      {formatPrice(cart.totalPrice)}
                    </span>
                  </div>

                  {/* Shipping */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-500">
                      Shipping
                    </span>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
                      Free
                    </span>
                  </div>

                  {/* Taxes */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-500">
                      Taxes & Discounts
                    </span>

                    <span className="text-xs font-medium text-gray-400">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-5 flex items-center justify-between border-t border-indigo-200/70 pt-5">
                  <div>
                    <p className="text-base font-extrabold text-gray-900">
                      Total
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">
                      Including shipping
                    </p>
                  </div>

                  <p className="bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-600 bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
                    {formatPrice(cart.totalPrice)}
                  </p>
                </div>

                {/* Trust Badge */}
                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-green-100 bg-green-50/70 px-3 py-3">
                  <FiShield className="shrink-0 text-green-600" />

                  <span className="text-[11px] font-semibold text-green-700">
                    Safe & Secure Payment
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Note */}
            <p className="mt-4 px-4 text-center text-[11px] leading-5 text-gray-400">
              By completing your purchase, you agree to our applicable terms
              and conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;