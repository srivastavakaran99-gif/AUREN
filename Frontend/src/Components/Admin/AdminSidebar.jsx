// import {
//   FaBoxOpen,
//   FaSignOutAlt,
//   FaStore,
//   FaUser,
//   FaTachometerAlt,
// } from "react-icons/fa";
// import { FaEnvelope } from "react-icons/fa";
// import { FaClipboardList } from "react-icons/fa6";

// import { useDispatch } from "react-redux";

// import { Link, NavLink, useNavigate } from "react-router-dom";

// import { logout } from "../../redux/slices/authSlice";

// import { clearCart } from "../../redux/slices/cartSlice";

// const AdminSidebar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(logout());
//     dispatch(clearCart());
//     navigate("/");
//   };

//   const navLinkClass = ({ isActive }) =>
//     `group relative flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 ${
//       isActive
//         ? "bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-950/30"
//         : "text-gray-400 hover:bg-white/[0.07] hover:text-white"
//     }`;

//   const iconClass = (isActive) =>
//     `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
//       isActive
//         ? "bg-white/15 text-white"
//         : "bg-white/[0.06] text-gray-400 group-hover:bg-violet-500/20 group-hover:text-violet-300"
//     }`;

//   return (
//     <aside className="flex h-full min-h-0 w-full flex-col overflow-y-auto overflow-x-hidden overscroll-contain bg-gradient-to-b from-[#171326] via-[#201331] to-[#171326] px-5 py-6 text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//       {/* BRAND LOGO */}
//       <div className="shrink-0">
//         <Link to="/admin" className="group flex items-center gap-3">
//           <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-3xl font-black text-white shadow-lg shadow-purple-950/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-purple-500/30">
//             A
//             <div className="absolute -right-5 -top-5 h-12 w-12 rounded-full bg-white/20 blur-xl" />
//           </div>

//           <div>
//             <h1 className="text-[27px] font-black tracking-[0.08em] text-white">
//               AUREN
//             </h1>

//             <p className="mt-0.5 text-[10px] font-bold tracking-[0.25em] text-violet-300">
//               ADMIN WORKSPACE
//             </p>
//           </div>
//         </Link>
//       </div>

//       {/* ADMIN PROFILE CARD */}
//       <div className="mt-9 shrink-0 rounded-2xl border border-white/10 bg-white/[0.05] p-4 shadow-lg shadow-black/10">
//         <div className="flex items-center gap-3">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-xl text-white shadow-lg shadow-purple-950/30">
//             <FaUser />
//           </div>

//           <div className="min-w-0 flex-1">
//             <p className="truncate text-sm font-extrabold text-white">
//               Administrator
//             </p>

//             <p className="mt-1 text-xs font-medium text-violet-300">
//               Store Management
//             </p>
//           </div>

//           <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
//         </div>
//       </div>

//       {/* MAIN NAVIGATION */}
//       <div className="mt-9 shrink-0">
//         <div className="mb-4 flex items-center justify-between px-3">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-gray-500">
//             Main Menu
//           </p>

//           <p className="text-[10px] font-bold tracking-wider text-gray-600">
//             01—04
//           </p>
//         </div>

//         <nav className="flex flex-col gap-2">
//           {/* DASHBOARD */}
//           <NavLink to="/admin" end className={navLinkClass}>
//             {({ isActive }) => (
//               <>
//                 {isActive && (
//                   <span className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-white" />
//                 )}

//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className={iconClass(isActive)}>
//                     <FaTachometerAlt className="text-lg" />
//                   </div>

//                   <span className="text-sm font-bold">Dashboard</span>
//                 </div>

//                 <span className="text-lg opacity-80 transition-transform duration-300 group-hover:translate-x-1">
//                   ↗
//                 </span>
//               </>
//             )}
//           </NavLink>

//           {/* USERS */}
//           <NavLink to="/admin/users" className={navLinkClass}>
//             {({ isActive }) => (
//               <>
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className={iconClass(isActive)}>
//                     <FaUser className="text-lg" />
//                   </div>

//                   <span className="text-sm font-bold">Users</span>
//                 </div>

//                 <span
//                   className={`h-2 w-2 rounded-full ${
//                     isActive
//                       ? "bg-white"
//                       : "bg-gray-700 group-hover:bg-violet-400"
//                   }`}
//                 />
//               </>
//             )}
//           </NavLink>

//           {/* PRODUCTS */}
//           <NavLink to="/admin/products" className={navLinkClass}>
//             {({ isActive }) => (
//               <>
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className={iconClass(isActive)}>
//                     <FaBoxOpen className="text-lg" />
//                   </div>

//                   <span className="text-sm font-bold">Products</span>
//                 </div>

//                 <span
//                   className={`h-2 w-2 rounded-full ${
//                     isActive
//                       ? "bg-white"
//                       : "bg-gray-700 group-hover:bg-violet-400"
//                   }`}
//                 />
//               </>
//             )}
//           </NavLink>
//           <NavLink to="/admin/contact-messages" className={navLinkClass}>
//             {({ isActive }) => (
//               <>
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className={iconClass(isActive)}>
//                     <FaEnvelope className="text-lg" />
//                   </div>

//                   <span className="text-sm font-bold">Contact Messages</span>
//                 </div>

//                 <span
//                   className={`h-2 w-2 rounded-full ${
//                     isActive
//                       ? "bg-white"
//                       : "bg-gray-700 group-hover:bg-violet-400"
//                   }`}
//                 />
//               </>
//             )}
//           </NavLink>

//           {/* ORDERS */}
//           <NavLink to="/admin/orders" className={navLinkClass}>
//             {({ isActive }) => (
//               <>
//                 <div className="flex min-w-0 items-center gap-3">
//                   <div className={iconClass(isActive)}>
//                     <FaClipboardList className="text-lg" />
//                   </div>

//                   <span className="text-sm font-bold">Orders</span>
//                 </div>

//                 <span
//                   className={`h-2 w-2 rounded-full ${
//                     isActive
//                       ? "bg-white"
//                       : "bg-gray-700 group-hover:bg-violet-400"
//                   }`}
//                 />
//               </>
//             )}
//           </NavLink>
//         </nav>
//       </div>

//       {/* STORE NAVIGATION */}
//       <div className="mt-9 shrink-0">
//         <div className="mb-4 px-3">
//           <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-gray-500">
//             Store
//           </p>
//         </div>

//         <NavLink
//           to="/"
//           end
//           className="group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-gray-400 transition-all duration-300 hover:bg-white/[0.07] hover:text-white"
//         >
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-gray-400 transition-all duration-300 group-hover:bg-violet-500/20 group-hover:text-violet-300">
//               <FaStore className="text-lg" />
//             </div>

//             <span className="text-sm font-bold">Visit Shop</span>
//           </div>

//           <span className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
//             ↗
//           </span>
//         </NavLink>
//       </div>

//       {/* BOTTOM SECTION */}
//       <div className="mt-auto shrink-0 pt-8">
//         {/* LOGOUT CARD */}
//         <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-lg shadow-black/10">
//           <div className="mb-4">
//             <p className="text-xs font-bold text-white">
//               Leaving the workspace?
//             </p>

//             <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
//               Sign out securely from your admin account.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleLogout}
//             className="group flex w-full items-center justify-center gap-2.5 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-400/40 hover:bg-rose-500 hover:text-white hover:shadow-lg hover:shadow-rose-950/30"
//           >
//             <FaSignOutAlt className="transition-transform duration-300 group-hover:-translate-x-1" />
//             Log Out
//           </button>
//         </div>

//         {/* SIDEBAR FOOTER */}
//         <div className="mt-5 shrink-0 border-t border-white/[0.08] pt-4 text-center">
//           <p className="text-[10px] font-semibold tracking-[0.16em] text-gray-600">
//             AUREN © {new Date().getFullYear()}
//           </p>

//           <p className="mt-1 text-[9px] font-medium tracking-wider text-gray-700">
//             YOUR STYLE. YOUR STORE.
//           </p>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default AdminSidebar;

//================ ALPHA 1
import {
  FaBoxOpen,
  FaSignOutAlt,
  FaStore,
  FaUser,
  FaTachometerAlt,
  FaEnvelope,
  FaChartLine,
} from "react-icons/fa";

import { FaClipboardList } from "react-icons/fa6";

import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { logout } from "../../redux/slices/authSlice";
import { clearCart } from "../../redux/slices/cartSlice";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/");
  };

  const navLinkClass = ({ isActive }) =>
    `group relative flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-950/30"
        : "text-gray-400 hover:bg-white/[0.07] hover:text-white"
    }`;

  const iconClass = (isActive) =>
    `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
      isActive
        ? "bg-white/15 text-white"
        : "bg-white/[0.06] text-gray-400 group-hover:bg-violet-500/20 group-hover:text-violet-300"
    }`;

  const navigationItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: FaTachometerAlt,
      end: true,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: FaUser,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: FaBoxOpen,
    },
    {
      name: "Contact Messages",
      path: "/admin/contact-messages",
      icon: FaEnvelope,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: FaClipboardList,
    },
    {
      name: "Financial Analytics",
      path: "/admin/financial-analytics",
      icon: FaChartLine,
    },
  ];

  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-y-auto overflow-x-hidden overscroll-contain bg-gradient-to-b from-[#171326] via-[#201331] to-[#171326] px-5 py-6 text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

      {/* BRAND LOGO */}

      <div className="shrink-0">
        <Link to="/admin" className="group flex items-center gap-3">

          <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 text-3xl font-black text-white shadow-lg shadow-purple-950/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-purple-500/30">
            A

            <div className="absolute -right-5 -top-5 h-12 w-12 rounded-full bg-white/20 blur-xl" />
          </div>

          <div>
            <h1 className="text-[27px] font-black tracking-[0.08em] text-white">
              AUREN
            </h1>

            <p className="mt-0.5 text-[10px] font-bold tracking-[0.25em] text-violet-300">
              ADMIN WORKSPACE
            </p>
          </div>

        </Link>
      </div>

      {/* ADMIN PROFILE */}

      <div className="mt-9 shrink-0 rounded-2xl border border-white/10 bg-white/[0.05] p-4 shadow-lg shadow-black/10">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-xl text-white shadow-lg shadow-purple-950/30">
            <FaUser />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-white">
              Administrator
            </p>

            <p className="mt-1 text-xs font-medium text-violet-300">
              Store Management
            </p>
          </div>

          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />

        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <div className="mt-9 shrink-0">

        <div className="mb-4 flex items-center justify-between px-3">

          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-gray-500">
            Main Menu
          </p>

          <p className="text-[10px] font-bold tracking-wider text-gray-600">
            01—06
          </p>

        </div>

        <nav className="flex flex-col gap-2">

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end || false}
                className={navLinkClass}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-white" />
                    )}

                    <div className="flex min-w-0 items-center gap-3">

                      <div className={iconClass(isActive)}>
                        <Icon className="text-lg" />
                      </div>

                      <span className="text-sm font-bold">
                        {item.name}
                      </span>

                    </div>

                    <span className="text-lg opacity-80 transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}

        </nav>
      </div>

      {/* STORE NAVIGATION */}

      <div className="mt-9 shrink-0">

        <div className="mb-4 px-3">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-gray-500">
            Store
          </p>
        </div>

        <NavLink
          to="/"
          end
          className="group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-gray-400 transition-all duration-300 hover:bg-white/[0.07] hover:text-white"
        >

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-gray-400 transition-all duration-300 group-hover:bg-violet-500/20 group-hover:text-violet-300">
              <FaStore className="text-lg" />
            </div>

            <span className="text-sm font-bold">
              Visit Shop
            </span>

          </div>

          <span className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>

        </NavLink>

      </div>

      {/* BOTTOM SECTION */}

      <div className="mt-auto shrink-0 pt-8">

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-lg shadow-black/10">

          <div className="mb-4">

            <p className="text-xs font-bold text-white">
              Leaving the workspace?
            </p>

            <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
              Sign out securely from your admin account.
            </p>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full items-center justify-center gap-2.5 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-400/40 hover:bg-rose-500 hover:text-white hover:shadow-lg hover:shadow-rose-950/30"
          >
            <FaSignOutAlt className="transition-transform duration-300 group-hover:-translate-x-1" />

            Log Out
          </button>

        </div>

        <div className="mt-5 shrink-0 border-t border-white/[0.08] pt-4 text-center">

          <p className="text-[10px] font-semibold tracking-[0.16em] text-gray-600">
            AUREN © {new Date().getFullYear()}
          </p>

          <p className="mt-1 text-[9px] font-medium tracking-wider text-gray-700">
            YOUR STYLE. YOUR STORE.
          </p>

        </div>

      </div>

    </aside>
  );
};

export default AdminSidebar;