// import { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import register from "../assets/register.webp";
// import { registerUser } from "../redux/slices/authSlice";
// import { useDispatch, useSelector } from "react-redux";
// import { mergeGuestCartIntoUserCart } from "../redux/slices/cartSlice";

// const Register = () => {
//   const [email, setEmail] = useState("");
//   const [name, setName] = useState("");
//   const [password, setPassword] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { user, guestId,loading } = useSelector((state) => state.auth);
//   const { cart } = useSelector((state) => state.cart);

//   //Get redirect parameter and check if it's checkout or something
//   const redirect = new URLSearchParams(location.search).get("redirect") || "/";
//   const isCheckoutRedirect = redirect.includes("checkout");
  
//   useEffect(() => {
//     if (user) {
//       if (cart?.products.length > 0 && guestId) {
//         dispatch(mergeGuestCartIntoUserCart({ guestId, user })).then(() => {
//           navigate(isCheckoutRedirect ? "/checkout" : "/");
//         });
//       } else {
//         navigate(isCheckoutRedirect ? "/checkout" : "/");
//       }
//     }
//   }, [user, guestId, cart, navigate, isCheckoutRedirect, dispatch]);

//   const handleSumbit = (e) => {
//     e.preventDefault();
//     dispatch(registerUser({ name, email, password }));
//     console.log("User register:", { name, email, password });
//   };
//   return (
//     <div className="flex">
//       <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 ">
//         <form
//           onSubmit={handleSumbit}
//           className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm"
//         >
//           <div className="flex justify-center mb-6">
//             <h2 className="text-xl font-medium ">Shopify</h2>
//           </div>
//           <h2 className="text-2xl font-bold text-center mb-6">Hey there! 👋</h2>
//           <p className="text-center mb-6">
//             Enter your username and password to Login
//           </p>
//           <div className="mb-4">
//             <label className="block text-sm font-semibold mb-2">Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full p-2 border rounded"
//               placeholder="Enter your name"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-sm font-semibold mb-2">Email</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-2 border rounded"
//               placeholder="Enter your email address"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block text-sm font-semibold mb-2">Password</label>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full p-2 border rounded"
//               placeholder="Enter your password"
//             />
//           </div>
//           <button
//             type="sumbit"
//             className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition"
//           >
//             {loading ? "Loading..." : "Sign Up"}
//           </button>
//           <p className="mt-6 text-center text-sm">
//             Don't have an account ?{" "}
//             <Link to={`/login?redirect=${encodeURIComponent(redirect)}`} className="text-blue-500">
//               Login
//             </Link>
//           </p>
//         </form>
//       </div>
//       <div className="hidden md:block w-1/2 bg-gray-800">
//         <div className="h-full flex flex-col justify-center items-center">
//           <img
//             src={register}
//             alt="Login to Account"
//             className="h-[750px] w-full object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import register from "../assets/register.webp";

import { registerUser } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { mergeGuestCartIntoUserCart } from "../redux/slices/cartSlice";

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowUpRight,
  FiShield,
FiShoppingBag,
FiCheck,
FiStar,
} from "react-icons/fi";

const Register = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, guestId, loading } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const redirect =
    new URLSearchParams(location.search).get("redirect") || "/";

  const isCheckoutRedirect = redirect.includes("checkout");

  useEffect(() => {
    if (user) {
      if (cart?.products?.length > 0 && guestId) {
        dispatch(mergeGuestCartIntoUserCart({ guestId, user })).then(() => {
          navigate(isCheckoutRedirect ? "/checkout" : "/");
        });
      } else {
        navigate(isCheckoutRedirect ? "/checkout" : "/");
      }
    }
  }, [user, guestId, cart, navigate, isCheckoutRedirect, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    dispatch(registerUser({ name, email, password }));
  };

  return (
    <div className="min-h-screen bg-[#090611] relative overflow-hidden flex items-center justify-center p-3 sm:p-5 lg:p-8">

      {/* Ambient Background */}
      <div className="absolute w-[500px] h-[500px] bg-violet-700/20 rounded-full blur-[150px] -top-64 -left-40 pointer-events-none" />
      <div className="absolute w-[500px] h-[500px] bg-fuchsia-600/15 rounded-full blur-[150px] -bottom-64 -right-40 pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full max-w-[1400px] min-h-[780px] lg:min-h-[820px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] bg-[#110d1b] rounded-[30px] lg:rounded-[38px] overflow-hidden border border-white/10 shadow-[0_40px_120px_-35px_rgba(124,58,237,0.3)]">

        {/* LEFT - VISUAL SECTION */}
        <section className="relative hidden lg:block overflow-hidden">

          <img
            src={register}
            alt="Discover AUREN fashion collection"
            className="absolute inset-0 w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[2000ms]"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0615] via-[#170d29]/50 to-[#160b28]/20" />

          <div className="absolute inset-0 bg-gradient-to-r from-violet-950/30 to-transparent" />

          {/* Decorative Rings */}
          <div className="absolute top-16 right-16 w-48 h-48 rounded-full border border-white/20" />
          <div className="absolute top-28 right-28 w-24 h-24 rounded-full border border-white/20" />

          <div className="relative z-10 h-full p-12 xl:p-16 flex flex-col justify-between text-white">

            {/* Brand */}
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 flex items-center justify-center">
                <FiShoppingBag size={23} />
              </div>

              <div>
                <h1 className="text-3xl font-black tracking-[0.2em]">
                  AUREN
                </h1>

                <p className="text-[9px] tracking-[0.3em] text-white/60 uppercase">
                  Beyond Ordinary
                </p>
              </div>
            </Link>

            {/* Main Content */}
            <div className="max-w-lg">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 mb-7">
                <FiStar className="text-fuchsia-300" />

                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/80">
                  A New Perspective on Style
                </span>
              </div>

              <h2 className="text-5xl xl:text-7xl font-black leading-[1.08] tracking-tight">
                Discover
                <br />
                Your Own
                <br />

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-purple-300 to-violet-200">
                  Elegance.
                </span>
              </h2>

              <p className="mt-7 text-white/65 text-base xl:text-lg leading-relaxed max-w-md">
                More than just fashion. A collection of timeless styles
                designed to express who you are.
              </p>

              {/* Floating Glass Card */}
              <div className="mt-10 max-w-sm p-5 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-white/50 font-bold">
                      Your Experience
                    </p>

                    <h3 className="text-xl font-bold mt-2">
                      Starts Here.
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg">
                    <FiArrowUpRight size={23} />
                  </div>
                </div>

                <div className="h-px bg-white/15 my-5" />

                <div className="flex items-center gap-3 text-sm text-white/75">
                  <span className="w-6 h-6 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
                    <FiCheck size={13} />
                  </span>

                  Discover curated collections
                </div>

              </div>

            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase text-white/45">
              <span>© {new Date().getFullYear()} AUREN</span>
              <span>Style • Quality • Identity</span>
            </div>

          </div>
        </section>

        {/* RIGHT - REGISTER SECTION */}
        <section className="relative flex items-center justify-center px-6 py-12 sm:px-12 lg:px-12 xl:px-20">

          {/* Form Background Effects */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 w-full max-w-[430px]">

            {/* Mobile Brand */}
            <Link to="/" className="lg:hidden flex items-center gap-3 mb-12">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white">
                <FiShoppingBag size={21} />
              </div>

              <div>
                <h1 className="text-2xl font-black tracking-[0.2em] text-white">
                  AUREN
                </h1>

                <p className="text-[9px] tracking-[0.25em] text-white/40 uppercase">
                  Beyond Ordinary
                </p>
              </div>
            </Link>

            {/* Heading */}
            <div className="mb-9">

              <div className="flex items-center gap-2 text-violet-300 mb-5">
                <span className="w-7 h-[2px] bg-fuchsia-400" />

                <span className="text-[10px] uppercase tracking-[0.25em] font-bold">
                  Create Your Account
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Join the
                <br />

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-300">
                  AUREN World.
                </span>
              </h2>

              <p className="text-white/45 text-sm mt-5 leading-relaxed">
                Create your account and make your everyday style extraordinary.
              </p>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-xs font-bold text-white/75 mb-2.5 tracking-wide"
                >
                  FULL NAME
                </label>

                <div className="relative">
                  <FiUser
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 group-focus-within:text-violet-400 transition-colors"
                    size={18}
                  />

                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                    className="w-full h-14 pl-12 pr-4 rounded-xl bg-white/[0.045] border border-white/10 text-white text-sm placeholder:text-white/25 outline-none transition-all duration-300 hover:bg-white/[0.07] focus:border-violet-400/70 focus:bg-violet-500/[0.06] focus:ring-4 focus:ring-violet-500/10"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-xs font-bold text-white/75 mb-2.5 tracking-wide"
                >
                  EMAIL ADDRESS
                </label>

                <div className="relative">
                  <FiMail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 group-focus-within:text-violet-400 transition-colors"
                    size={18}
                  />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full h-14 pl-12 pr-4 rounded-xl bg-white/[0.045] border border-white/10 text-white text-sm placeholder:text-white/25 outline-none transition-all duration-300 hover:bg-white/[0.07] focus:border-violet-400/70 focus:bg-violet-500/[0.06] focus:ring-4 focus:ring-violet-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="group">
                <label
                  htmlFor="password"
                  className="block text-xs font-bold text-white/75 mb-2.5 tracking-wide"
                >
                  PASSWORD
                </label>

                <div className="relative">
                  <FiLock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 group-focus-within:text-violet-400 transition-colors"
                    size={18}
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                    className="w-full h-14 pl-12 pr-12 rounded-xl bg-white/[0.045] border border-white/10 text-white text-sm placeholder:text-white/25 outline-none transition-all duration-300 hover:bg-white/[0.07] focus:border-violet-400/70 focus:bg-violet-500/[0.06] focus:ring-4 focus:ring-violet-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 hover:text-violet-300 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <FiEyeOff size={19} />
                    ) : (
                      <FiEye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full h-14 mt-4 rounded-xl overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white font-bold text-sm shadow-[0_12px_35px_-12px_rgba(168,85,247,0.7)] hover:shadow-[0_15px_45px_-12px_rgba(217,70,239,0.65)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {loading ? "Creating Your Account..." : "Create My Account"}

                  {!loading && (
                    <FiArrowUpRight
                      size={19}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  )}
                </span>

                <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>

            </form>

            {/* Login */}
            <div className="mt-8 text-center">
              <p className="text-sm text-white/45">
                Already part of AUREN?

                <Link
                  to={`/login?redirect=${encodeURIComponent(redirect)}`}
                  className="ml-2 text-fuchsia-300 font-bold hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              </p>
            </div>

            {/* Security */}
            <div className="mt-9 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-white/30">
              <FiShield size={14} />

              <span className="text-[10px] tracking-wide">
                Your personal information stays protected.
              </span>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default Register;