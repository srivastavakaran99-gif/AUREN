// import {
//   FiPhoneCall,
//   FiArrowRight,
//   FiMail,
//   FiMapPin,
// } from "react-icons/fi";

// import { IoLogoInstagram } from "react-icons/io";
// import { RiTwitterXLine } from "react-icons/ri";
// import { TbBrandMeta } from "react-icons/tb";

// import { Link } from "react-router-dom";

// const Footer = () => {

//   const shopLinks = [
//     {
//       label: "Men's Top Wear",
//       to: "/collections/all?gender=Men&category=Top%20Wear",
//     },
//     {
//       label: "Women's Top Wear",
//       to: "/collections/all?gender=Women&category=Top%20Wear",
//     },
//     {
//       label: "Men's Bottom Wear",
//       to: "/collections/all?gender=Men&category=Bottom%20Wear",
//     },
//     {
//       label: "Women's Bottom Wear",
//       to: "/collections/all?gender=Women&category=Bottom%20Wear",
//     },
//   ];

//   const supportLinks = [
//     {
//       label: "Contact Us",
//       to: "/contact-us",
//     },
//     {
//       label: "About Us",
//       to: "/about-us",
//     },
//     {
//       label: "FAQs",
//       to: "/contact-us",
//     },
//     {
//       label: "Features",
//       to: "/features",
//     },
//   ];

//   const socialLinks = [
//     {
//       label: "Facebook",
//       icon: TbBrandMeta,
//       href: "https://www.facebook.com",
//     },
//     {
//       label: "Instagram",
//       icon: IoLogoInstagram,
//       href: "https://www.instagram.com",
//     },
//     {
//       label: "X",
//       icon: RiTwitterXLine,
//       href: "https://x.com",
//     },
//   ];

//   return (
//     <footer className="relative overflow-hidden bg-[#171326] text-white">

//       {/* Background Effects */}
//       <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />

//       <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[100px]" />

//       <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">

//         {/* Newsletter Section */}
//         <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-2 lg:items-center">

//           <div>

//             <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">

//               <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />

//               Stay in the loop

//             </span>

//             <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">

//               A little style.

//               <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">

//                 A lot of inspiration.

//               </span>

//             </h2>

//             <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400">

//               Be the first to discover new collections, exclusive events,
//               and special offers crafted for your style.

//             </p>

//             <p className="mt-3 text-sm font-semibold text-violet-200">

//               Sign up and get 10% off your first order.

//             </p>

//           </div>

//           <div className="w-full lg:max-w-xl lg:justify-self-end">

//             <form
//               onSubmit={(e) => e.preventDefault()}
//               className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-all duration-300 focus-within:border-violet-400/50 focus-within:shadow-[0_0_30px_rgba(139,92,246,0.12)] sm:flex-row"
//             >

//               <div className="flex min-w-0 flex-1 items-center gap-3 px-3">

//                 <FiMail className="shrink-0 text-lg text-violet-300" />

//                 <input
//                   type="email"
//                   placeholder="Enter your email address"
//                   aria-label="Email address"
//                   className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
//                   required
//                 />

//               </div>

//               <button
//                 type="submit"
//                 className="group/btn flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-violet-500/25"
//               >

//                 Subscribe

//                 <FiArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />

//               </button>

//             </form>

//             <p className="mt-3 text-xs text-gray-500">

//               By subscribing, you agree to receive updates from AUREN.

//             </p>

//           </div>

//         </div>

//         {/* Footer Main Content */}
//         <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

//           {/* Brand */}
//           <div>

//             <Link to="/" className="group inline-flex items-center gap-3">

//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-3xl font-serif font-bold italic text-white shadow-lg shadow-violet-900/40 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">

//                 A

//               </div>

//               <div>

//                 <h2 className="font-serif text-3xl font-bold tracking-[0.18em] text-white">

//                   AUREN

//                 </h2>

//                 <p className="mt-0.5 text-[9px] font-semibold tracking-[0.35em] text-gray-500">

//                   WEAR YOUR IDENTITY

//                 </p>

//               </div>

//             </Link>

//             <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">

//               Discover your identity through fashion. Explore timeless
//               styles, fresh collections, and everyday essentials.

//             </p>

//             <div className="mt-6 flex items-center gap-3">

//               {socialLinks.map((social) => {

//                 const Icon = social.icon;

//                 return (

//                   <a
//                     key={social.label}
//                     href={social.href}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     aria-label={social.label}
//                     className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white hover:shadow-lg hover:shadow-violet-500/10"
//                   >

//                     <Icon className="text-lg transition-transform duration-300 hover:scale-110" />

//                   </a>

//                 );

//               })}

//             </div>

//           </div>

//           {/* Shop Links */}
//           <div>

//             <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">

//               Shop

//             </h3>

//             <ul className="space-y-4">

//               {shopLinks.map((item) => (

//                 <li key={item.label}>

//                   <Link
//                     to={item.to}
//                     className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-violet-300"
//                   >

//                     <span className="h-1 w-1 rounded-full bg-violet-500 opacity-0 transition-opacity group-hover:opacity-100" />

//                     {item.label}

//                   </Link>

//                 </li>

//               ))}

//             </ul>

//           </div>

//           {/* Support Links */}
//           <div>

//             <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">

//               Customer Care

//             </h3>

//             <ul className="space-y-4">

//               {supportLinks.map((item) => (

//                 <li key={item.label}>

//                   <Link
//                     to={item.to}
//                     className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-violet-300"
//                   >

//                     <span className="h-1 w-1 rounded-full bg-violet-500 opacity-0 transition-opacity group-hover:opacity-100" />

//                     {item.label}

//                   </Link>

//                 </li>

//               ))}

//             </ul>

//           </div>

//           {/* Contact */}
//           <div>

//             <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">

//               Get in Touch

//             </h3>

//             <div className="space-y-5">

//               <div className="flex items-start gap-3">

//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">

//                   <FiPhoneCall className="text-lg" />

//                 </div>

//                 <div>

//                   <p className="text-xs text-gray-500">
//                     Call Us
//                   </p>

//                   <a
//                     href="tel:0123245678"
//                     className="mt-1 block text-sm font-semibold text-gray-200 transition-colors hover:text-violet-300"
//                   >

//                     0123-245-678

//                   </a>

//                 </div>

//               </div>

//               <div className="flex items-start gap-3">

//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">

//                   <FiMapPin className="text-lg" />

//                 </div>

//                 <div>

//                   <p className="text-xs text-gray-500">
//                     Our Promise
//                   </p>

//                   <p className="mt-1 text-sm font-semibold text-gray-200">

//                     Style delivered to you.

//                   </p>

//                 </div>

//               </div>

//             </div>

//           </div>

//         </div>

//         {/* Footer Bottom */}
//         <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

//           <p className="text-xs tracking-wide text-gray-500">

//             © 2026 AUREN. All rights reserved.

//           </p>

//           <p className="text-xs font-medium tracking-wider text-gray-500">

//             MADE FOR YOUR IDENTITY

//             <span className="ml-2 text-violet-400">
//               *
//             </span>

//           </p>

//         </div>

//       </div>

//     </footer>
//   );
// };

// export default Footer;
import { useState } from "react";

import axios from "axios";

import {
  FiPhoneCall,
  FiArrowRight,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

import { IoLogoInstagram } from "react-icons/io";

import { RiTwitterXLine } from "react-icons/ri";

import { TbBrandMeta } from "react-icons/tb";

import { Link } from "react-router-dom";

import { toast } from "sonner";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const shopLinks = [
    {
      label: "Men's Top Wear",
      to: "/collections/all?gender=Men&category=Top%20Wear",
    },
    {
      label: "Women's Top Wear",
      to: "/collections/all?gender=Women&category=Top%20Wear",
    },
    {
      label: "Men's Bottom Wear",
      to: "/collections/all?gender=Men&category=Bottom%20Wear",
    },
    {
      label: "Women's Bottom Wear",
      to: "/collections/all?gender=Women&category=Bottom%20Wear",
    },
  ];

  const supportLinks = [
    {
      label: "Contact Us",
      to: "/contact-us",
    },
    {
      label: "About Us",
      to: "/about-us",
    },
    {
      label: "FAQs",
      to: "/contact-us",
    },
    {
      label: "Features",
      to: "/features",
    },
  ];

  const socialLinks = [
    {
      label: "Facebook",
      icon: TbBrandMeta,
      href: "https://www.facebook.com",
    },
    {
      label: "Instagram",
      icon: IoLogoInstagram,
      href: "https://www.instagram.com",
    },
    {
      label: "X",
      icon: RiTwitterXLine,
      href: "https://x.com",
    },
  ];

  // Newsletter Subscription
  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/subscribe`,
        {
          email: email.trim().toLowerCase(),
        }
      );

      toast.success(
        response.data.message || "Successfully subscribed!"
      );

      setEmail("");
    } catch (error) {
      console.error("Newsletter Subscription Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to subscribe. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#171326] text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-violet-600/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 lg:px-12">

        {/* Newsletter Section */}
        <div className="grid gap-10 border-b border-white/10 pb-14 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
              Stay in the loop
            </span>

            <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              A little style.
              <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                A lot of inspiration.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-400">
              Be the first to discover new collections, exclusive events,
              and special offers crafted for your style.
            </p>

            <p className="mt-3 text-sm font-semibold text-violet-200">
              Sign up and get 10% off your first order.
            </p>
          </div>

          <div className="w-full lg:max-w-xl lg:justify-self-end">
            <form
              onSubmit={handleSubscribe}
              className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl transition-all duration-300 focus-within:border-violet-400/50 focus-within:shadow-[0_0_30px_rgba(139,92,246,0.12)] sm:flex-row"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <FiMail className="shrink-0 text-lg text-violet-300" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
                  required
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group/btn flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Subscribing..." : "Subscribe"}

                {!loading && (
                  <FiArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                )}
              </button>
            </form>

            <p className="mt-3 text-xs text-gray-500">
              By subscribing, you agree to receive updates from AUREN.
            </p>
          </div>
        </div>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="group inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-3xl font-serif font-bold italic text-white shadow-lg shadow-violet-900/40 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                A
              </div>

              <div>
                <h2 className="font-serif text-3xl font-bold tracking-[0.18em] text-white">
                  AUREN
                </h2>

                <p className="mt-0.5 text-[9px] font-semibold tracking-[0.35em] text-gray-500">
                  WEAR YOUR IDENTITY
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
              Discover your identity through fashion. Explore timeless
              styles, fresh collections, and everyday essentials.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white hover:shadow-lg hover:shadow-violet-500/10"
                  >
                    <Icon className="text-lg transition-transform duration-300 hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">
              Shop
            </h3>

            <ul className="space-y-4">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-violet-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-violet-500 opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">
              Customer Care
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-violet-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-violet-500 opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">
              Get in Touch
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <FiPhoneCall className="text-lg" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Call Us</p>

                  <a
                    href="tel:0123245678"
                    className="mt-1 block text-sm font-semibold text-gray-200 transition-colors hover:text-violet-300"
                  >
                    0123-245-678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                  <FiMapPin className="text-lg" />
                </div>

                <div>
                  <p className="text-xs text-gray-500">Our Promise</p>

                  <p className="mt-1 text-sm font-semibold text-gray-200">
                    Style delivered to you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs tracking-wide text-gray-500">
            © 2026 AUREN. All rights reserved.
          </p>

          <p className="text-xs font-medium tracking-wider text-gray-500">
            MADE FOR YOUR IDENTITY
            <span className="ml-2 text-violet-400">*</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;