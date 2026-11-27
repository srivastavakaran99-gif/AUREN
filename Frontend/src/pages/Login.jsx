// import { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import login from "../assets/login.webp"
// import { loginUser } from "../redux/slices/authSlice";
// import { useDispatch, useSelector } from "react-redux";
// import { mergeGuestCartIntoUserCart } from "../redux/slices/cartSlice";


// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const {user,guestId,loading} = useSelector((state)=> state.auth);
//   const {cart} = useSelector((state)=> state.cart);

//   //Get redirect parameter and check if it's checkout or something
//   const redirect = new URLSearchParams(location.search).get("redirect") || "/";
//   const isCheckoutRedirect = redirect.includes("checkout");

//   useEffect(()=>{
//     if(user){
//       if(cart?.products.length > 0 && guestId){
//         dispatch(mergeGuestCartIntoUserCart({guestId,user})).then(()=>{
//           navigate(isCheckoutRedirect ? "/checkout" : "/");
//         }); 
//       }else{
//         navigate(isCheckoutRedirect ? "/checkout" : "/");
//       }
//     }
//   },[user,guestId,cart,navigate,isCheckoutRedirect,dispatch])




//    const handleSumbit = (e) =>{
//     e.preventDefault();
//     dispatch(loginUser({email,password}))
//     console.log("User Login:" , {email,password})
//   }
//   return (
//     <div className="flex">
//       <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 ">
//         <form onSubmit={handleSumbit} className="w-full max-w-md bg-white p-8 rounded-lg border shadow-sm">
//           <div className="flex justify-center mb-6">
//             <h2 className="text-xl font-medium ">Shopify</h2>
//           </div>
//           <h2 className="text-2xl font-bold text-center mb-6">Hey there! 👋</h2>
//           <p className="text-center mb-6">
//             Enter your username and password to Login
//           </p>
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
//               className="w-full p-2 boredr rounded"
//               placeholder="Enter your password"
//             />
//           </div>
//           <button type="sumbit" className="w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition">
//             {loading ? "Laoding..." : "Sign In"}
//           </button>
//           <p className="mt-6 text-center text-sm">
//             Don't have an account ?{" "}
//             <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className="text-blue-500">
//                Register
//             </Link>
//           </p>
//         </form>
//       </div>
//       <div className="hidden md:block w-1/2 bg-gray-800">
//       <div className="h-full flex flex-col justify-center items-center">
//         <img src={login} alt="Login to Account" className="h-[750px] w-full object-cover"/>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import login from "../assets/login.webp";

import { loginUser } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { mergeGuestCartIntoUserCart } from "../redux/slices/cartSlice";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
  FiShoppingBag,
  FiCheckCircle,
  FiStar,
} from "react-icons/fi";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, guestId, loading } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  // Redirect parameter
  const redirect =
    new URLSearchParams(location.search).get("redirect") || "/";

  const isCheckoutRedirect = redirect.includes("checkout");

  // Existing authentication and guest cart merge logic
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

    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090611] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-10">

      {/* Background Glows */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-violet-700/20 blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-fuchsia-700/15 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full max-w-[1250px] min-h-[700px] lg:min-h-[760px] grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[30px] sm:rounded-[38px] border border-white/10 bg-[#110c1d]/90 shadow-[0_30px_100px_-25px_rgba(0,0,0,0.8)] backdrop-blur-xl">

        {/* LEFT SIDE - IMAGE / BRAND SECTION */}
        <div className="hidden md:block relative overflow-hidden bg-[#170d29]">

          {/* Background Image */}
          <img
            src={login}
            alt="Welcome to AUREN"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Image Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090611] via-[#170d29]/55 to-[#170d29]/20" />
          <div className="absolute inset-0 bg-gradient-to-br from-violet-950/40 via-transparent to-fuchsia-950/40" />

          {/* Decorative Elements */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute top-10 right-10 w-40 h-40 rounded-full border border-white/15" />
          <div className="absolute bottom-32 -right-20 w-72 h-72 rounded-full border border-fuchsia-300/20" />

          {/* Image Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-10 lg:p-14 text-white">

            {/* Top Brand */}
            <Link to="/" className="inline-flex items-center gap-3 w-fit group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:rotate-6 transition-transform duration-300">
                <FiShoppingBag size={23} />
              </div>

              <div>
                <h1 className="text-2xl font-black tracking-[0.2em]">
                  AUREN
                </h1>
                <p className="text-[9px] font-bold tracking-[0.25em] uppercase text-white/50">
                  Style meets elegance
                </p>
              </div>
            </Link>

            {/* Main Content */}
            <div className="max-w-md mb-5">

              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/20 bg-fuchsia-300/10 backdrop-blur-md px-4 py-2 mb-7">
                <FiStar className="text-fuchsia-300" size={13} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-fuchsia-200">
                  The AUREN Experience
                </span>
              </div>

              <h2 className="text-4xl lg:text-5xl xl:text-[60px] font-black leading-[1.12] tracking-tight">
                Welcome
                <br />
                Back to
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-300 via-violet-300 to-indigo-200">
                  Your Style.
                </span>
              </h2>

              <p className="text-white/65 text-sm lg:text-base leading-relaxed mt-6 max-w-sm">
                Your favourite collections, timeless styles and personal
                shopping experience are just one sign-in away.
              </p>

              {/* Feature Card */}
              <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl p-4 shadow-xl shadow-black/10">

                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-400/15 text-emerald-300 flex items-center justify-center">
                  <FiCheckCircle size={23} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    Your style journey continues
                  </p>
                  <p className="text-xs text-white/50 mt-1">
                    Sign in to discover what's new.
                  </p>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] text-white/40 font-semibold tracking-wider uppercase">
              <span>© {new Date().getFullYear()} AUREN</span>
              <span>Style • Quality • Elegance</span>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="relative flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 xl:px-20">

          {/* Mobile Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 mb-12 w-fit group md:hidden"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:rotate-6 transition-transform duration-300">
              <FiShoppingBag size={21} />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-[0.18em] text-white">
                AUREN
              </h1>
              <p className="text-[9px] font-bold tracking-[0.22em] text-white/40 uppercase">
                Style meets elegance
              </p>
            </div>
          </Link>

          {/* Heading */}
          <div className="mb-9">

            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-400/20 px-4 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-300">
                Welcome Back
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[43px] font-black tracking-tight text-white leading-tight">
              Sign in to
              <br />
              your account
              <span className="text-fuchsia-400">.</span>
            </h2>

            <p className="text-white/45 text-sm sm:text-base mt-4 leading-relaxed">
              Welcome back! Enter your details to continue your shopping
              journey.
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-white/75 mb-2.5"
              >
                Email Address
              </label>

              <div className="relative group">

                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/30 group-focus-within:text-violet-400 transition-colors">
                  <FiMail size={18} />
                </div>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/[0.045] border border-white/10 text-white text-sm outline-none transition-all duration-300 placeholder:text-white/25 hover:border-violet-400/30 focus:bg-white/[0.07] focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/10"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />

              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-white/75 mb-2.5"
              >
                Password
              </label>

              <div className="relative group">

                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-white/30 group-focus-within:text-violet-400 transition-colors">
                  <FiLock size={18} />
                </div>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-14 pl-12 pr-12 rounded-2xl bg-white/[0.045] border border-white/10 text-white text-sm outline-none transition-all duration-300 placeholder:text-white/25 hover:border-violet-400/30 focus:bg-white/[0.07] focus:border-violet-400/60 focus:ring-4 focus:ring-violet-500/10"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 px-4 flex items-center text-white/35 hover:text-violet-300 transition-colors"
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full h-14 mt-3 rounded-2xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-600 text-white font-bold text-sm tracking-wide shadow-[0_12px_35px_-12px_rgba(139,92,246,0.7)] hover:shadow-[0_16px_40px_-10px_rgba(192,38,211,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              <span className="flex items-center justify-center gap-3">
                {loading ? "Signing you in..." : "Sign In"}

                {!loading && (
                  <FiArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                )}
              </span>
            </button>

          </form>

          {/* Register Link */}
          <div className="mt-9 text-center">
            <p className="text-sm text-white/45">
              Don't have an account?{" "}

              <Link
                to={`/register?redirect=${encodeURIComponent(redirect)}`}
                className="font-bold text-violet-300 hover:text-fuchsia-300 transition-colors"
              >
                Create Account
              </Link>
            </p>
          </div>

          {/* Security Note */}
          <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-white/30">
            <FiShield size={14} />
            <span className="text-[11px] font-medium">
              Your information is protected and secure.
            </span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;