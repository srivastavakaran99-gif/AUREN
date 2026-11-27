import { RiDeleteBin3Fill } from "react-icons/ri";
import { FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { useDispatch } from "react-redux";

import {
  removeFromCart,
  updateCartItemQuantity,
} from "../../redux/slices/cartSlice";

import { useCurrency } from "../../context/CurrencyContext";

const CartContents = ({ cart, userId, guestId }) => {
  const dispatch = useDispatch();
  const { currency } = useCurrency();

  // Convert and format price according to selected currency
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

  // Handle adding or subtracting cart quantity
  const handleAddToCart = (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta;

    if (newQuantity >= 1) {
      dispatch(
        updateCartItemQuantity({
          productId,
          quantity: newQuantity,
          guestId,
          userId,
          size,
          color,
        }),
      );
    }
  };

  // Handle removing product from cart
  const handleRemoveFromCart = (productId, size, color) => {
    dispatch(
      removeFromCart({
        productId,
        guestId,
        userId,
        size,
        color,
      }),
    );
  };

  return (
    <div className="space-y-4">
      {cart?.products?.map((product, index) => (
        <div
          key={`${product.productId}-${product.size}-${product.color}-${index}`}
          className="group relative overflow-hidden rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-white via-white to-violet-50/80 p-3 shadow-[0_5px_25px_rgba(79,70,229,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-[0_12px_30px_rgba(79,70,229,0.12)] sm:p-4"
        >
          {/* Subtle card glow */}{" "}
          <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-violet-200/20 blur-3xl transition-all duration-500 group-hover:bg-pink-200/30" />
          <div className="relative flex items-start gap-3 sm:gap-5">
            {/* Product Image */}
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 sm:h-36 sm:w-28">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5" />
            </div>

            {/* Product Details */}
            <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
              <div>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                    AUREN
                  </span>

                  <span className="text-[10px] font-medium text-gray-400">
                    Item {index + 1}
                  </span>
                </div>

                <h3 className="line-clamp-2 text-sm font-bold leading-5 text-gray-800 transition-colors duration-300 group-hover:text-indigo-700 sm:text-base">
                  {product.name}
                </h3>

                {/* Size and Color */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-indigo-100 bg-white/80 px-2.5 py-1 text-xs font-medium text-gray-600">
                    Size:{" "}
                    <span className="font-bold text-indigo-700">
                      {product.size}
                    </span>
                  </span>

                  <span className="rounded-lg border border-violet-100 bg-white/80 px-2.5 py-1 text-xs font-medium text-gray-600">
                    Color:{" "}
                    <span className="font-bold text-violet-700">
                      {product.color}
                    </span>
                  </span>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="mt-4 flex items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-indigo-100 bg-white p-1 shadow-sm">
                  {/* Decrease Quantity */}
                  <button
                    type="button"
                    onClick={() =>
                      handleAddToCart(
                        product.productId,
                        -1,
                        product.quantity,
                        product.size,
                        product.color,
                      )
                    }
                    disabled={product.quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-indigo-600 transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-800 active:scale-90 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <FiMinus size={13} />
                  </button>

                  {/* Current Quantity */}
                  <span className="min-w-9 px-2 text-center text-sm font-bold text-gray-800">
                    {product.quantity}
                  </span>

                  {/* Increase Quantity */}
                  <button
                    type="button"
                    onClick={() =>
                      handleAddToCart(
                        product.productId,
                        1,
                        product.quantity,
                        product.size,
                        product.color,
                      )
                    }
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-indigo-600 transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-800 active:scale-90"
                  >
                    <FiPlus size={13} />
                  </button>
                </div>

                <span className="hidden text-xs font-medium text-gray-400 sm:inline">
                  Adjust quantity
                </span>
              </div>
            </div>

            {/* Price and Delete Button */}
            <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
              <div className="text-right">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  Price
                </p>

                <p className="mt-1 text-sm font-extrabold text-transparent bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-600 bg-clip-text sm:text-base">
                  {formatPrice(product.price)}
                </p>
              </div>

              {/* Remove Product */}
              <button
                type="button"
                onClick={() =>
                  handleRemoveFromCart(
                    product.productId,
                    product.size,
                    product.color,
                  )
                }
                aria-label={`Remove ${product.name} from cart`}
                title="Remove item"
                className="mt-4 flex h-9 w-9 items-center justify-center rounded-xl border border-red-100 bg-red-50/80 text-red-400 transition-all duration-300 hover:scale-105 hover:border-red-200 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-200/60 active:scale-95"
              >
                <RiDeleteBin3Fill className="h-4 w-4" />
              </button>
            </div>
          </div>
          {/* Bottom Accent */}
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 transition-all duration-500 group-hover:w-full" />
        </div>
      ))}

      {/* Cart Items Footer */}
      {cart?.products?.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-gradient-to-r from-indigo-50/70 via-white to-pink-50/70 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
            <FiShoppingBag className="text-indigo-600" />
            <span>Shopping Bag</span>
          </div>

          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-indigo-700 shadow-sm">
            {cart.products.length}{" "}
            {cart.products.length === 1 ? "Item" : "Items"}
          </span>
        </div>
      )}
    </div>
  );
};

export default CartContents;
