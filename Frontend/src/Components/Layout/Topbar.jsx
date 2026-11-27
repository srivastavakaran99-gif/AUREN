// import { TbBrandMeta } from "react-icons/tb";
// import { IoLogoInstagram } from "react-icons/io";
// import { RiTwitterXLine } from "react-icons/ri";

// const Topbar = () => {
//   return (
//     <div className="bg-rabbit-red text-white">
//       <div className="container mx-auto flex justify-between items-center py-3 px-4">
//         <div className="hidden md:flex items-center space-x-4">
//           <a href="#" className="hover:text-gray-300" />
//           <TbBrandMeta className="h-5 w-5" />
//           <a href="#" className="hover:text-gray-300" />
//           <IoLogoInstagram className="h-5 w-5" />
//           <a href="#" className="hover:text-gray-300" />
//           <RiTwitterXLine className="h-4 w-4" />
//         </div>

//         <div className="text-sm text-center flex-grow">
//           <span>We Ship worldwide - Fast and reliable Shipping</span>
//         </div>

//         <div className="text-sm hidden md:block">
//           <a href="tel:+1234353" className="hover:text-gray-300" />
//           +1 (234) 567-890
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Topbar;

import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";
import { FiArrowUpRight, FiTruck } from "react-icons/fi";

const Topbar = () => {
  return (
    <div className="relative overflow-hidden bg-[#171326] text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-16 -top-20 h-36 w-36 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -bottom-20 h-36 w-36 rounded-full bg-fuchsia-600/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[44px] max-w-[1440px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">

        {/* Social Links */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://www.meta.com/"
            aria-label="Meta"
            className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white hover:shadow-[0_4px_15px_rgba(139,92,246,0.25)]"
          >
            <TbBrandMeta className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
          </a>

          <a
            href="https://www.instagram.com/?hl=en"
            aria-label="Instagram"
            className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:bg-fuchsia-500/20 hover:text-white hover:shadow-[0_4px_15px_rgba(217,70,239,0.25)]"
          >
            <IoLogoInstagram className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
          </a>

          <a
            href="https://x.com/"
            aria-label="X Twitter"
            className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/15 hover:text-white"
          >
            <RiTwitterXLine className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          </a>
        </div>

        {/* Shipping Announcement */}
        <div className="flex flex-1 items-center justify-center gap-2 text-center">
          <FiTruck className="hidden text-base text-violet-300 sm:block" />

          <p className="text-[11px] font-medium tracking-wide text-gray-200 sm:text-xs">
            <span className="font-semibold text-white">
              Complimentary Shipping
            </span>
            <span className="mx-1.5 text-violet-400">✦</span>
            Worldwide Delivery — Fast & Reliable
          </p>

          <FiArrowUpRight className="hidden text-sm text-violet-300 sm:block" />
        </div>

        {/* Contact */}
        <div className="hidden items-center md:flex">
          <a
            href="tel:+1234353"
            className="group flex items-center gap-2 text-xs font-medium text-gray-300 transition-colors duration-300 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            +1 (234) 567-890
          </a>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
    </div>
  );
};

export default Topbar;


