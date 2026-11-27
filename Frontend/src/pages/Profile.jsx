// import { useDispatch, useSelector } from "react-redux"
// import MyOrdersPage from "./MyOrdersPage"
// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";
// import { logout } from "../redux/slices/authSlice";
// import { clearCart } from "../redux/slices/cartSlice";

// const Profile = () => {
//     const {user} = useSelector((state)=>state.auth);
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     useEffect(()=>{
//         if(!user){
//             navigate("/login");
//         }

//     },[user,navigate]);

//     const handleLogout = () =>{
//         dispatch(logout());
//         dispatch(clearCart());
//         navigate("/login")

//     }


//   return <div className="min-h-screen flex flex-col">
//     <div className="flex-grow container mx-auto p-4 md:p-6">
//         <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0">
//             {/* Left Section  */}
//             <div className="w-full md:w-1/3 lg:w-1/4 shadow-md rounded-lg p-6">
//             <h1 className="text-2xl md:text-3xl font-bold mb-4">
//                 {user?.name}
//             </h1>
//             <p className="text-lg text-gray-600 mb-4">{user?.email}</p>
//             <button onClick={handleLogout} className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600">
//                 Log Out
//             </button>
//             </div>
//             <div className="w-full md:w-2/3 lg:w-3/4">
//             <MyOrdersPage/>
//             </div>
//         </div>
//     </div>
//   </div>
// }

// export default Profile
import { useDispatch, useSelector } from "react-redux";
import MyOrdersPage from "./MyOrdersPage";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { logout } from "../redux/slices/authSlice";
import { clearCart } from "../redux/slices/cartSlice";

import {
  FiUser,
  FiMail,
  FiLogOut,
  FiShield,
  FiPackage,
  FiArrowUpRight,
} from "react-icons/fi";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate("/login");
  };

  if (!user) return null;

  const userInitial = user?.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="min-h-screen bg-[#f7f7fc] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-200/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-96 right-0 w-96 h-96 bg-pink-200/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">

        {/* Page Heading */}
        <div className="mb-9 md:mb-12">
          <div className="flex items-center gap-2 text-sm font-semibold text-violet-600 mb-3">
            <span className="w-8 h-[2px] bg-violet-500 rounded-full" />
            AUREN ACCOUNT
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-900">
                My Account
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">
                  .
                </span>
              </h1>

              <p className="text-gray-500 mt-3 text-sm sm:text-base">
                Manage your personal information and keep track of your orders.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 bg-white/80 border border-gray-200 px-4 py-2.5 rounded-full w-fit shadow-sm">
              <FiShield className="text-emerald-500 text-base" />
              <span>Secure Account</span>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[330px_minmax(0,1fr)] gap-7 lg:gap-9 items-start">

          {/* LEFT PROFILE PANEL */}
          <aside className="w-full">

            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#211044] via-[#49217d] to-[#7929a8] text-white shadow-[0_25px_70px_-25px_rgba(91,33,182,0.55)]">

              {/* Decorative Background */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-white/10" />
              <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full border border-white/10" />
              <div className="absolute bottom-20 -left-20 w-48 h-48 bg-fuchsia-500/20 blur-3xl rounded-full" />

              <div className="relative p-7 sm:p-8">

                {/* Profile Label */}
                <div className="flex items-center justify-between mb-9">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-white/60 uppercase">
                    Personal Profile
                  </span>

                  <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase bg-emerald-400/15 text-emerald-300 border border-emerald-300/20 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Active
                  </span>
                </div>

                {/* Avatar */}
                <div className="relative w-24 h-24 mb-6">
                  <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-fuchsia-400 to-violet-300 blur-md opacity-70" />

                  <div className="relative w-24 h-24 rounded-[30px] bg-gradient-to-br from-white/30 to-white/10 border border-white/30 backdrop-blur-xl flex items-center justify-center shadow-xl">
                    <span className="text-4xl font-black text-white">
                      {userInitial}
                    </span>
                  </div>

                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-emerald-400 border-[3px] border-[#49217d] flex items-center justify-center text-white">
                    <FiUser size={13} />
                  </div>
                </div>

                {/* User Name */}
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight break-words">
                  {user?.name}
                </h2>

                <p className="text-white/55 text-xs font-semibold tracking-[0.15em] uppercase mt-2">
                  AUREN Member
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-white/25 via-white/10 to-transparent my-7" />

                {/* User Details */}
                <div className="space-y-5">

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-violet-200">
                      <FiUser size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-white/45 mb-1">
                        Full Name
                      </p>

                      <p className="text-sm font-semibold text-white break-words">
                        {user?.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-violet-200">
                      <FiMail size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-white/45 mb-1">
                        Email Address
                      </p>

                      <p className="text-sm font-semibold text-white break-all">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="group mt-9 w-full flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white text-gray-900 font-bold text-sm shadow-lg shadow-black/10 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 active:scale-[0.98]"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center group-hover:bg-rose-100 transition-colors">
                      <FiLogOut size={17} />
                    </span>

                    Log Out
                  </span>

                  <FiArrowUpRight className="text-gray-400 group-hover:text-rose-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={18} />
                </button>

              </div>

              {/* Bottom Decoration */}
              <div className="relative h-1.5 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400" />
            </div>

            {/* Account Info Card */}
            <div className="mt-5 bg-white/80 backdrop-blur-xl border border-white rounded-[24px] p-5 shadow-[0_10px_35px_-20px_rgba(31,41,55,0.25)]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-100 to-fuchsia-100 text-violet-600 flex items-center justify-center">
                  <FiShield size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Your account is protected
                  </h3>

                  <p className="text-xs text-gray-500 mt-1">
                    Your account details stay private.
                  </p>
                </div>
              </div>
            </div>

          </aside>

          {/* RIGHT ORDERS SECTION */}
          <main className="min-w-0">

            <div className="relative overflow-hidden rounded-[26px] bg-white border border-gray-100 shadow-[0_15px_50px_-30px_rgba(31,41,55,0.25)]">

              {/* Orders Header */}
              <div className="relative overflow-hidden px-5 sm:px-8 py-7 sm:py-8 bg-gradient-to-r from-[#241044] via-[#49217d] to-[#702b9e] text-white">

                <div className="absolute -right-10 -top-24 w-64 h-64 rounded-full border border-white/10" />
                <div className="absolute -right-2 -top-16 w-44 h-44 rounded-full border border-white/10" />

                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-white/15 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                      <FiPackage size={25} />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/55 mb-1">
                        Your Shopping Activity
                      </p>

                      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        My Orders
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-white/80 bg-white/10 border border-white/15 rounded-full px-4 py-2.5 w-fit">
                    <FiPackage size={15} />
                    Order History
                  </div>

                </div>
              </div>

              {/* Existing Orders Component */}
              <div className="p-4 sm:p-6 lg:p-7">
                <MyOrdersPage />
              </div>

            </div>

          </main>

        </div>

        {/* Footer Note */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-200/80 pt-6">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} AUREN. All rights reserved.
          </p>

          <p className="text-xs text-gray-400">
            Designed for a better shopping experience.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Profile;