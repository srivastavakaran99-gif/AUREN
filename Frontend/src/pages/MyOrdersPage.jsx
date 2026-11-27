// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { fetchUserOrders } from "../redux/slices/orderSlice";
// import { useCurrency } from "../context/CurrencyContext";

// const MyOrdersPage = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const { orders, loading, error } = useSelector((state) => state.orders);
//   const { currency } = useCurrency();

//   useEffect(() => {
//     dispatch(fetchUserOrders());
//   }, [dispatch]);

//   const handleRowClick = (orderId) => {
//     navigate(`/order/${orderId}`);
//   };

//   // USD to INR conversion (Fixed rate: 1 USD = 90 INR)
//   const formatPrice = (price) => {
//     const exchangeRate = 90;
//     const numericPrice = Number(price) || 0;

//     const convertedPrice =
//       currency === "INR" ? numericPrice * exchangeRate : numericPrice;

//     return new Intl.NumberFormat(
//       currency === "INR" ? "en-IN" : "en-US",
//       {
//         style: "currency",
//         currency: currency === "INR" ? "INR" : "USD",
//         minimumFractionDigits: 2,
//         maximumFractionDigits: 2,
//       }
//     ).format(convertedPrice);
//   };

//   if (loading) return <p>Loading ...</p>;

//   if (error) return <p>Error : {error}</p>;

//   return (
//     <div className="max-w-7xl mx-auto p-4 sm:p-6">
//       <h2 className="text-xl sm:text-2xl font-bold mb-6">
//         My Orders
//       </h2>

//       <div className="relative shadow-md sm:rounded-lg overflow-hidden">
//         <table className="min-w-full text-left text-gray-500">
//           <thead className="bg-gray-300 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="py-2 px-4 sm:py-3">Image</th>
//               <th className="py-2 px-4 sm:py-3">Order ID</th>
//               <th className="py-2 px-4 sm:py-3">Created</th>
//               <th className="py-2 px-4 sm:py-3">Shipping Address</th>
//               <th className="py-2 px-4 sm:py-3">Items</th>
//               <th className="py-2 px-4 sm:py-3">Price</th>
//               <th className="py-2 px-4 sm:py-3">Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {orders.length > 0 ? (
//               orders.map((order) => (
//                 <tr
//                   key={order._id}
//                   onClick={() => handleRowClick(order._id)}
//                   className="border-b hover:border-gray-50 cursor-pointer"
//                 >
//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     <img
//                       src={order.orderItems[0].image}
//                       alt={order.orderItems[0].name}
//                       className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg"
//                     />
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4 font-medium text-gray-900 whitespace-nowrap">
//                     #{order._id}
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     {new Date(order.createdAt).toLocaleDateString()}{" "}
//                     {new Date(order.createdAt).toLocaleTimeString()}
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     {order.shippingAddress
//                       ? `${order.shippingAddress.city}, ${order.shippingAddress.country}`
//                       : "N/A"}
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     {order.orderItems.length}
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     {formatPrice(order.totalPrice)}
//                   </td>

//                   <td className="py-2 px-2 sm:py-4 sm:px-4">
//                     <span
//                       className={`${
//                         order.isPaid
//                           ? "bg-green-100 text-green-700"
//                           : "bg-red-100 text-red-700"
//                       } px-2 py-1 rounded-full text-xs sm:text-sm font-medium`}
//                     >
//                       {order.isPaid ? "Paid" : "Pending"}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="py-4 px-4 text-center text-gray-500"
//                 >
//                   You have no orders
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MyOrdersPage;
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
FiPackage,
FiCalendar,
FiMapPin,
FiArrowRight,
FiShoppingBag,
FiClock,
FiCheckCircle,
FiAlertCircle,
FiBox,
} from "react-icons/fi";

import { fetchUserOrders } from "../redux/slices/orderSlice";
import { useCurrency } from "../context/CurrencyContext";

const MyOrdersPage = () => {
const navigate = useNavigate();
const dispatch = useDispatch();

const { orders, loading, error } = useSelector(
(state) => state.orders
);

const { currency } = useCurrency();

useEffect(() => {
dispatch(fetchUserOrders());
}, [dispatch]);

const handleRowClick = (orderId) => {
navigate(`/order/${orderId}`);
};

// USD to INR conversion (Fixed rate: 1 USD = 90 INR)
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
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }
).format(convertedPrice);


};

const formatDate = (date) => {
if (!date) return "Date unavailable";


return new Date(date).toLocaleDateString("en-IN", {
  day: "numeric",
  month: "short",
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

// Loading State
if (loading) {
return ( <div className="flex min-h-[65vh] items-center justify-center bg-[#f8f7ff] px-4"> <div className="rounded-3xl border border-indigo-100 bg-white px-10 py-9 text-center shadow-xl shadow-indigo-100/40"> <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-violet-600" />


      <h2 className="font-bold text-gray-800">
        Loading Your Orders
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Please wait while we fetch your order history.
      </p>
    </div>
  </div>
);


}

// Error State
if (error) {
return ( <div className="flex min-h-[65vh] items-center justify-center bg-[#f8f7ff] px-4"> <div className="max-w-md rounded-3xl border border-red-100 bg-white p-8 text-center shadow-xl shadow-red-100/30"> <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500"> <FiAlertCircle className="text-2xl" /> </div>


      <h2 className="text-xl font-extrabold text-gray-800">
        Something Went Wrong
      </h2>

      <p className="mt-3 text-sm text-red-500">
        {error}
      </p>

      <button
        type="button"
        onClick={() => dispatch(fetchUserOrders())}
        className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5"
      >
        Try Again
      </button>
    </div>
  </div>
);


}

return ( <div className="relative min-h-screen overflow-hidden bg-[#f8f7ff] px-4 py-10 sm:px-6 lg:py-14">


  {/* Background Glow */}
  <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-indigo-200/30 blur-[110px]" />

  <div className="pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-pink-200/30 blur-[120px]" />

  <div className="relative mx-auto max-w-6xl">

    {/* Page Heading */}
    <div className="mb-9">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 shadow-sm">
        <FiShoppingBag className="text-indigo-600" />

        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
          Your AUREN Account
        </span>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            My{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              Orders
            </span>
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-6 text-gray-500">
            Track your purchases and explore your complete
            shopping history with AUREN.
          </p>
        </div>

        {orders?.length > 0 && (
          <div className="flex w-fit items-center gap-3 rounded-2xl border border-indigo-100 bg-white px-5 py-3 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-200">
              <FiPackage className="text-lg" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Total Orders
              </p>

              <p className="text-xl font-extrabold text-gray-800">
                {orders.length}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>

    {/* Orders List */}
    {orders?.length > 0 ? (
      <div className="space-y-5">

        {orders.map((order) => {
          const firstItem = order.orderItems?.[0];

          const totalItems =
            order.orderItems?.reduce(
              (total, item) =>
                total + (Number(item.quantity) || 0),
              0
            ) || 0;

          return (
            <div
              key={order._id}
              onClick={() => handleRowClick(order._id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleRowClick(order._id);
                }
              }}
              role="button"
              tabIndex={0}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-indigo-100/80 bg-white shadow-[0_8px_35px_rgba(79,70,229,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_15px_45px_rgba(79,70,229,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
            >

              {/* Card Top */}
              <div className="flex flex-col justify-between gap-4 border-b border-indigo-50 bg-gradient-to-r from-indigo-50/70 via-white to-violet-50/50 px-5 py-4 sm:flex-row sm:items-center sm:px-6">

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Order ID
                  </p>

                  <p className="mt-1 break-all text-sm font-extrabold text-gray-800">
                    #{order._id}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">

                  {/* Payment Status */}
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                      order.isPaid
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {order.isPaid ? (
                      <FiCheckCircle />
                    ) : (
                      <FiClock />
                    )}

                    {order.isPaid ? "Paid" : "Pending"}
                  </span>

                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500">
                    <FiCalendar className="text-indigo-500" />

                    {formatDate(order.createdAt)}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                  {/* Product Image */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 p-1 sm:h-28 sm:w-24">
                      {firstItem?.image ? (
                        <img
                          src={firstItem.image}
                          alt={firstItem.name || "Ordered product"}
                          className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-indigo-300">
                          <FiBox className="text-3xl" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 sm:hidden">
                      <h3 className="line-clamp-2 text-sm font-bold text-gray-800">
                        {firstItem?.name || "Order Items"}
                      </h3>

                      {order.orderItems?.length > 1 && (
                        <p className="mt-1 text-xs text-indigo-600">
                          +{order.orderItems.length - 1} more products
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Product Information */}
                  <div className="hidden min-w-0 flex-1 sm:block">
                    <h3 className="line-clamp-2 text-base font-extrabold text-gray-800 transition-colors group-hover:text-indigo-700">
                      {firstItem?.name || "Order Items"}
                    </h3>

                    {order.orderItems?.length > 1 && (
                      <p className="mt-2 text-xs font-medium text-indigo-600">
                        +{order.orderItems.length - 1} more products in this order
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-400">
                      <span className="inline-flex items-center gap-1.5">
                        <FiPackage className="text-indigo-500" />
                        {totalItems} Items
                      </span>

                      <span className="h-1 w-1 rounded-full bg-gray-300" />

                      <span>
                        {formatTime(order.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="flex min-w-0 items-start gap-3 sm:w-48">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <FiMapPin />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        Shipping To
                      </p>

                      <p className="mt-1 truncate text-sm font-bold text-gray-700">
                        {order.shippingAddress?.city || "N/A"}
                      </p>

                      <p className="truncate text-xs text-gray-400">
                        {order.shippingAddress?.country || ""}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between border-t border-dashed border-indigo-100 pt-4 sm:block sm:w-36 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 sm:text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Order Total
                    </p>

                    <p className="mt-1 text-lg font-extrabold text-transparent bg-gradient-to-r from-indigo-700 to-fuchsia-600 bg-clip-text">
                      {formatPrice(order.totalPrice)}
                    </p>
                  </div>
                </div>

                {/* Mobile Product Details */}
                <div className="mt-4 flex items-center justify-between border-t border-indigo-50 pt-4 sm:hidden">
                  <div>
                    <p className="text-xs font-semibold text-gray-500">
                      {totalItems} Items
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {formatTime(order.createdAt)}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600">
                    View Details
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Card Bottom */}
              <div className="hidden items-center justify-between border-t border-indigo-50 bg-[#fcfbff] px-6 py-3 sm:flex">
                <p className="text-xs font-medium text-gray-400">
                  View complete order information
                </p>

                <span className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 transition-all group-hover:gap-3">
                  View Order Details
                  <FiArrowRight />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    ) : (

      /* Empty Orders State */
      <div className="rounded-3xl border border-indigo-100 bg-white px-6 py-16 text-center shadow-xl shadow-indigo-100/30 sm:py-20">

        <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-violet-100">
          <div className="absolute inset-2 rounded-full border border-indigo-200/70" />

          <FiShoppingBag className="relative text-4xl text-indigo-500" />
        </div>

        <h2 className="text-2xl font-extrabold text-gray-900">
          No Orders Yet
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
          Your shopping journey with AUREN is waiting to begin.
          Explore our collection and find something you love.
        </p>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="group mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          Start Shopping

          <FiArrowRight className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    )}

    {/* Bottom Note */}
    {orders?.length > 0 && (
      <div className="mt-7 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
        <FiCheckCircle className="text-green-500" />

        Your order history is securely maintained with AUREN.
      </div>
    )}
  </div>
</div>


);
};

export default MyOrdersPage;
