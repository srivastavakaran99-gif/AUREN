// import { Link } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { useEffect } from "react";

// import { fetchAdminProducts } from "../redux/slices/adminProductSlice";
// import { fetchAllOrders } from "../redux/slices/adminOrderSlice";

// const AdminHomePage = () => {
//   const dispatch = useDispatch();

//   // ADMIN PRODUCTS STATE
//   const {
//     products = [],
//     totalProducts = 0,
//     loading: productsLoading,
//     error: productsError,
//   } = useSelector((state) => state.adminProducts);

//   // ADMIN ORDERS STATE
//   const {
//     orders = [],
//     totalOrders = 0,
//     totalSales = 0,
//     loading: ordersLoading,
//     error: ordersError,
//   } = useSelector((state) => state.adminOrders);

//   // FETCH DASHBOARD DATA
//   useEffect(() => {
//     dispatch(fetchAdminProducts());
//     dispatch(fetchAllOrders());
//   }, [dispatch]);

//   return (
//     <div className="max-w-7xl mx-auto p-6">

//       <h1 className="text-3xl font-bold mb-6">
//         Admin Dashboard
//       </h1>

//       {/* DASHBOARD CARDS */}

//       {productsLoading || ordersLoading ? (
//         <p>Loading...</p>
//       ) : productsError ? (
//         <p className="text-red-500">
//           Error fetching products: {productsError}
//         </p>
//       ) : ordersError ? (
//         <p className="text-red-500">
//           Error fetching orders: {ordersError}
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//           {/* REVENUE */}

//           <div className="p-4 shadow-md rounded-lg">
//             <h2 className="text-xl font-semibold">
//               Revenue
//             </h2>

//             <p className="text-2xl">
//               ${Number(totalSales || 0).toFixed(2)}
//             </p>
//           </div>

//           {/* TOTAL ORDERS */}

//           <div className="p-4 shadow-md rounded-lg">
//             <h2 className="text-xl font-semibold">
//               Total Orders
//             </h2>

//             <p className="text-2xl">
//               {totalOrders}
//             </p>

//             <Link
//               to="/admin/orders"
//               className="text-blue-500 hover:underline"
//             >
//               Manage Orders
//             </Link>
//           </div>

//           {/* TOTAL PRODUCTS */}

//           <div className="p-4 shadow-md rounded-lg">
//             <h2 className="text-xl font-semibold">
//               Total Products
//             </h2>

//             <p className="text-2xl">
//               {totalProducts}
//             </p>

//             <Link
//               to="/admin/products"
//               className="text-blue-500 hover:underline"
//             >
//               Manage Products
//             </Link>
//           </div>

//         </div>
//       )}

//       {/* RECENT ORDERS */}

//       <div className="mt-6">

//         <h2 className="text-2xl font-bold mb-4">
//           Recent Orders
//         </h2>

//         <div className="overflow-x-auto">

//           <table className="min-w-full text-left text-gray-500">

//             <thead className="bg-gray-100 text-xs uppercase text-gray-700">

//               <tr>
//                 <th className="py-3 px-2">Order ID</th>
//                 <th className="py-3 px-2">User</th>
//                 <th className="py-3 px-2">Total Price</th>
//                 <th className="py-3 px-2">Status</th>
//               </tr>

//             </thead>

//             <tbody>

//               {orders.length > 0 ? (
//                 orders.map((order) => (

//                   <tr
//                     key={order._id}
//                     className="border-b hover:bg-gray-50 cursor-pointer"
//                   >

//                     <td className="p-4">
//                       {order._id}
//                     </td>

//                     <td className="p-4">
//                       {order.user?.name || "User unavailable"}
//                     </td>

//                     <td className="p-4">
//                       {Number(order.totalPrice || 0).toFixed(2)}
//                     </td>

//                     <td className="p-4">
//                       {order.status || "Unknown"}
//                     </td>

//                   </tr>

//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={4}
//                     className="p-4 text-center text-gray-500"
//                   >
//                     No recent orders found.
//                   </td>
//                 </tr>
//               )}

//             </tbody>

//           </table>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default AdminHomePage;
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import {
  FiDollarSign,
  FiShoppingBag,
  FiPackage,
  FiArrowUpRight,
  FiRefreshCw,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiExternalLink,
} from "react-icons/fi";

import { fetchAdminProducts } from "../redux/slices/adminProductSlice";
import { fetchAllOrders } from "../redux/slices/adminOrderSlice";

const AdminHomePage = () => {
  const dispatch = useDispatch();

  // ADMIN PRODUCTS STATE
  const {
    products = [],
    totalProducts = 0,
    loading: productsLoading,
    error: productsError,
  } = useSelector((state) => state.adminProducts);

  // ADMIN ORDERS STATE
  const {
    orders = [],
    totalOrders = 0,
    totalSales = 0,
    loading: ordersLoading,
    error: ordersError,
  } = useSelector((state) => state.adminOrders);

  // FETCH DASHBOARD DATA
  useEffect(() => {
    dispatch(fetchAdminProducts());
    dispatch(fetchAllOrders());
  }, [dispatch]);

  const isLoading = productsLoading || ordersLoading;

  const recentOrders = orders.slice(0, 5);

  const stats = [
    {
      title: "Total Revenue",
      value: `$${Number(totalSales || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      description: "Total sales generated",
      icon: FiDollarSign,
      gradient: "from-violet-600 via-purple-600 to-fuchsia-600",
      shadow: "shadow-purple-200/60",
    },
    {
      title: "Total Orders",
      value: Number(totalOrders || 0).toLocaleString("en-US"),
      description: "Orders received",
      icon: FiShoppingBag,
      gradient: "from-indigo-600 via-blue-600 to-violet-600",
      shadow: "shadow-indigo-200/60",
    },
    {
      title: "Total Products",
      value: Number(totalProducts || 0).toLocaleString("en-US"),
      description: "Products in your store",
      icon: FiPackage,
      gradient: "from-fuchsia-600 via-pink-600 to-rose-500",
      shadow: "shadow-pink-200/60",
    },
  ];

  const getStatusStyle = (status) => {
    const normalizedStatus = String(status || "").toLowerCase();

    if (
      ["delivered", "completed", "paid"].includes(normalizedStatus)
    ) {
      return {
        className: "bg-emerald-50 text-emerald-700 border-emerald-100",
        icon: FiCheckCircle,
      };
    }

    if (
      ["pending", "processing"].includes(normalizedStatus)
    ) {
      return {
        className: "bg-amber-50 text-amber-700 border-amber-100",
        icon: FiClock,
      };
    }

    if (
      ["cancelled", "canceled", "failed"].includes(normalizedStatus)
    ) {
      return {
        className: "bg-rose-50 text-rose-700 border-rose-100",
        icon: FiAlertCircle,
      };
    }

    return {
      className: "bg-violet-50 text-violet-700 border-violet-100",
      icon: FiRefreshCw,
    };
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7f6fc]">

      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-300/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 top-80 h-96 w-96 rounded-full bg-fuchsia-300/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-4 py-7 sm:px-6 lg:px-8 lg:py-10">

        {/* PAGE HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-7 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />

              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-violet-600">
                AUREN MANAGEMENT
              </p>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              Admin Dashboard
              <span className="ml-2 text-violet-600">.</span>
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Manage your store and monitor your business performance.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-2xl border border-violet-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl sm:self-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-200">
              <FiPackage className="text-lg" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Store Status
              </p>
              <p className="text-sm font-extrabold text-emerald-600">
                Dashboard Active
              </p>
            </div>

            <span className="ml-1 h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          </div>

        </div>

        {/* DASHBOARD ERROR */}
        {(productsError || ordersError) && (
          <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
            <div className="flex items-center gap-2">
              <FiAlertCircle className="shrink-0 text-lg" />
              <span>
                {productsError
                  ? `Error fetching products: ${productsError}`
                  : `Error fetching orders: ${ordersError}`}
              </span>
            </div>
          </div>
        )}

        {/* STAT CARDS */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-48 animate-pulse rounded-3xl border border-violet-100 bg-white/80"
              />
            ))}
          </div>
        ) : !productsError && !ordersError ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${stat.gradient} p-6 text-white shadow-xl ${stat.shadow} transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* CARD DECORATIONS */}
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/15 transition-transform duration-500 group-hover:scale-125" />

                  <div className="absolute -right-5 -bottom-16 h-44 w-44 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative z-10 flex items-start justify-between">

                    <div>
                      <p className="text-sm font-semibold text-white/75">
                        {stat.title}
                      </p>

                      <h2 className="mt-4 break-all text-3xl font-black tracking-tight sm:text-4xl">
                        {stat.value}
                      </h2>

                      <p className="mt-3 text-xs font-medium text-white/70">
                        {stat.description}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner backdrop-blur-xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="text-2xl" />
                    </div>

                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-xs font-semibold text-white/70">
                      AUREN Overview
                    </span>

                    <FiArrowUpRight className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>

                </div>
              );
            })}

          </div>
        ) : null}

        {/* QUICK MANAGEMENT */}
        <div className="mb-8 mt-9">

          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">
              Store Management
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-gray-900">
              Quick Actions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <Link
              to="/admin/products"
              className="group flex items-center justify-between rounded-2xl border border-violet-100 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/70"
            >
              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-200 transition-transform duration-300 group-hover:scale-110">
                  <FiPackage className="text-xl" />
                </div>

                <div>
                  <h3 className="font-extrabold text-gray-900">
                    Manage Products
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Add, update and manage your products.
                  </p>
                </div>

              </div>

              <FiArrowUpRight className="text-xl text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-600" />
            </Link>

            <Link
              to="/admin/orders"
              className="group flex items-center justify-between rounded-2xl border border-violet-100 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/70"
            >
              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-pink-600 text-white shadow-lg shadow-pink-200 transition-transform duration-300 group-hover:scale-110">
                  <FiShoppingBag className="text-xl" />
                </div>

                <div>
                  <h3 className="font-extrabold text-gray-900">
                    Manage Orders
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    View and manage customer orders.
                  </p>
                </div>

              </div>

              <FiArrowUpRight className="text-xl text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fuchsia-600" />
            </Link>

          </div>
        </div>

        {/* RECENT ORDERS */}
        <div className="overflow-hidden rounded-3xl border border-white/90 bg-white/85 shadow-[0_12px_45px_rgba(79,70,229,0.07)] backdrop-blur-xl">

          {/* TABLE HEADER */}
          <div className="flex flex-col justify-between gap-4 border-b border-violet-100/80 p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">

            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <FiClock className="text-lg" />
                </div>

                <h2 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                  Recent Orders
                </h2>
              </div>

              <p className="mt-2 text-xs text-gray-500">
                Latest customer orders from your store.
              </p>
            </div>

            <Link
              to="/admin/orders"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-violet-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              View All Orders
              <FiExternalLink />
            </Link>

          </div>

          {/* ORDERS TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[650px] text-left">

              <thead>
                <tr className="bg-[#faf9ff] text-[10px] font-extrabold uppercase tracking-[0.15em] text-gray-400">
                  <th className="px-7 py-4">Order ID</th>
                  <th className="px-7 py-4">Customer</th>
                  <th className="px-7 py-4">Total Price</th>
                  <th className="px-7 py-4">Status</th>
                  <th className="px-7 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {ordersLoading ? (
                  [1, 2, 3].map((item) => (
                    <tr key={item}>
                      {[1, 2, 3, 4, 5].map((cell) => (
                        <td key={cell} className="px-7 py-6">
                          <div className="h-4 w-24 animate-pulse rounded-lg bg-violet-100" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : recentOrders.length > 0 ? (
                  recentOrders.map((order) => {
                    const statusStyle = getStatusStyle(order.status);
                    const StatusIcon = statusStyle.icon;

                    return (
                      <tr
                        key={order._id}
                        className="group transition-colors duration-200 hover:bg-violet-50/50"
                      >
                        <td className="px-7 py-5">
                          <span className="font-bold text-violet-700">
                            #{String(order._id).slice(-8).toUpperCase()}
                          </span>
                        </td>

                        <td className="px-7 py-5">
                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-fuchsia-100 text-xs font-extrabold text-violet-700">
                              {(order.user?.name || "U")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <span className="text-sm font-semibold text-gray-700">
                              {order.user?.name || "User unavailable"}
                            </span>

                          </div>
                        </td>

                        <td className="px-7 py-5">
                          <span className="text-sm font-extrabold text-gray-900">
                            ${Number(order.totalPrice || 0).toFixed(2)}
                          </span>
                        </td>

                        <td className="px-7 py-5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold capitalize ${statusStyle.className}`}
                          >
                            <StatusIcon className="text-xs" />
                            {order.status || "Unknown"}
                          </span>
                        </td>

                        <td className="px-7 py-5 text-right">
                          <Link
                            to="/admin/orders"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all duration-200 hover:bg-violet-100 hover:text-violet-700"
                            aria-label="View orders"
                          >
                            <FiArrowUpRight className="text-lg" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-16 text-center"
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
                        <FiShoppingBag className="text-2xl" />
                      </div>

                      <h3 className="mt-4 font-bold text-gray-800">
                        No Recent Orders
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        Customer orders will appear here.
                      </p>
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>

          {/* TABLE FOOTER */}
          {!ordersLoading && orders.length > 0 && (
            <div className="flex flex-col justify-between gap-2 border-t border-violet-100/70 bg-[#faf9ff] px-5 py-4 sm:flex-row sm:items-center sm:px-7">

              <p className="text-xs font-medium text-gray-500">
                Showing {recentOrders.length} of {totalOrders} orders
              </p>

              <Link
                to="/admin/orders"
                className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 transition-colors hover:text-fuchsia-600"
              >
                Explore all orders
                <FiArrowUpRight />
              </Link>

            </div>
          )}

        </div>

        {/* FOOTER NOTE */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-violet-100/70 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium text-gray-400">
            © {new Date().getFullYear()} AUREN. Admin Management Panel.
          </p>

          <p className="text-xs font-semibold tracking-wide text-violet-500">
            YOUR STYLE. YOUR STORE.
          </p>
        </div>

      </div>
    </div>
  );
};

export default AdminHomePage;