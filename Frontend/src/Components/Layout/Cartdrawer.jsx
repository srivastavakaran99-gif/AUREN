// import { IoMdClose } from "react-icons/io";
// import CartContents from "../Cart/CartContents";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// const Cartdrawer = ({ drawerOpen, toggleCartDrawer }) => {
//   const { user, guestId } = useSelector((state) => state.auth);
//   const { cart } = useSelector((state) => state.cart);
//   const userId = user ? user._id : null;

//   const navigate = useNavigate();
//   const handleCheckOut = () => {
//     toggleCartDrawer();
//     if (!user) {
//       navigate("/login?redirect=checkout");
//     } else {
//       navigate("/checkout");
//     }
//   };
//   return (
//     <div
//       className={`fixed top-0 right-0 w-3/4 sm:w-1/4 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex-col z-50 ${drawerOpen ? "translate-x-0" : "translate-x-full"} `}
//     >
//       {/* close button */}
//       <div className="flex justify-end p-4">
//         <button onClick={toggleCartDrawer}>
//           <IoMdClose className="h-6 w-6 text-gray-600" />
//         </button>
//       </div>
//       {/* cart contents with scrollable area */}
//       <div className="felx-grow p-4 overflow-y-auto">
//         <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
//         {cart && cart?.products?.length > 0 ? (
//           <CartContents cart={cart} userId={userId} guestId={guestId} />
//         ) : (
//           <p>Your cart is empty</p>
//         )}
//         {/* Component for cart contents */}
//       </div>
//       {/* checkout button fixed at the bottom */}
//       <div className="p-4 bg-white sticky bottom-0">
//         {cart && cart?.products?.length > 0 && (
//           <>
//             <button
//               onClick={handleCheckOut}
//               className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition "
//             >
//               Checkout
//             </button>
//             <p className="text-sm tracking-tighter text-gray-500 mt-2 text-center">
//               Shipping, taxes and discount codes calculated at checkout
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Cartdrawer;
import { useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import CartContents from "../Cart/CartContents";

const Cartdrawer = ({ drawerOpen, toggleCartDrawer }) => {
const { user, guestId } = useSelector((state) => state.auth);
const { cart } = useSelector((state) => state.cart);

const userId = user ? user._id : null;
const navigate = useNavigate();

// Prevent background page scrolling while cart drawer is open
useEffect(() => {
if (drawerOpen) {
const previousOverflow = document.body.style.overflow;


  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = previousOverflow;
  };
}


}, [drawerOpen]);

const handleCheckOut = () => {
toggleCartDrawer();


if (!user) {
  navigate("/login?redirect=checkout");
} else {
  navigate("/checkout");
}


};

const totalItems =
cart?.products?.reduce(
(total, product) => total + product.quantity,
0
) || 0;

return (
<>
{/* Background Overlay */}
<div
onClick={toggleCartDrawer}
className={`fixed inset-0 z-40 bg-gray-950/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          drawerOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
/>


  {/* Cart Drawer */}
  <div
    className={`fixed right-0 top-0 z-50 flex h-screen h-dvh w-[88%] max-w-[480px] flex-col overflow-hidden border-l border-indigo-100/70 bg-gradient-to-br from-white via-white to-violet-50/70 shadow-[-15px_0_50px_rgba(49,46,129,0.15)] transition-transform duration-300 ease-in-out sm:w-[420px] ${
      drawerOpen ? "translate-x-0" : "translate-x-full"
    }`}
  >
    {/* Drawer Header */}
    <div className="relative shrink-0 overflow-hidden border-b border-indigo-100/70 bg-gradient-to-r from-indigo-50 via-violet-50 to-pink-50 px-5 py-5 sm:px-6">
      <div className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-violet-200/40 blur-3xl" />

      <div className="relative flex items-center justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <FiShoppingBag className="text-lg text-indigo-600" />

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
              AUREN COLLECTION
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900">
            Your Cart
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your shopping bag
          </p>
        </div>

        <button
          type="button"
          onClick={toggleCartDrawer}
          aria-label="Close cart"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white bg-white/80 text-gray-600 shadow-sm transition-all duration-300 hover:rotate-90 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-200"
        >
          <IoMdClose className="h-6 w-6" />
        </button>
      </div>
    </div>

    {/* Scrollable Cart Contents */}
    <div
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-5"
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {cart?.products?.length > 0 ? (
        <CartContents
          cart={cart}
          userId={userId}
          guestId={guestId}
        />
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-pink-100">
            <FiShoppingBag className="text-3xl text-indigo-500" />
          </div>

          <h3 className="text-lg font-bold text-gray-800">
            Your Cart is Empty
          </h3>

          <p className="mt-2 max-w-[230px] text-sm leading-6 text-gray-500">
            Looks like you haven't added anything to your shopping bag yet.
          </p>

          <button
            type="button"
            onClick={toggleCartDrawer}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            Explore Collection
            <FiArrowRight />
          </button>
        </div>
      )}
    </div>

    {/* Checkout Footer */}
    {cart?.products?.length > 0 && (
      <div className="relative shrink-0 border-t border-indigo-100/80 bg-white/95 px-5 pb-5 pt-4 shadow-[0_-8px_25px_rgba(79,70,229,0.06)] sm:px-6">
        <button
          type="button"
          onClick={handleCheckOut}
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg shadow-indigo-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200/80 active:translate-y-0"
        >
          Proceed to Checkout
          <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <p className="mt-3 text-center text-[11px] leading-5 text-gray-400">
          Shipping, taxes and discount codes calculated at checkout.
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

          <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
            Secure Checkout
          </span>
        </div>
      </div>
    )}
  </div>
</>


);
};

export default Cartdrawer;
