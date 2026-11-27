// import { HiOutlineCreditCard, HiShoppingBag } from "react-icons/hi"
// import { HiArrowPathRoundedSquare } from "react-icons/hi2"

// const FeaturesSection = () => {
//   return <section className="py-16 px-4 bg-white">
//     <div  className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
//       {/* Feature 1 */}
//       <div className="flex flex-col items-center">
//         <div className="p-4 rounded-full mb-4">
//           <HiShoppingBag className="text-xl"/>
//         </div>
//         <h4 className="tracking-tighter mb-2">
//           FREE INTERNATIONAL SHIPPING
//         </h4>
//         <p className="text-gray-600 text-sm tracking-tight">
//           On all orders over $100.00
//         </p>
//       </div>



//       {/* Feature 2 */}
//       <div className="flex flex-col items-center">
//         <div className="p-4 rounded-full mb-4">
//           <HiArrowPathRoundedSquare className="text-xl"/>
//         </div>
//         <h4 className="tracking-tighter mb-2">
//           45 DAYS RETURN
//         </h4>
//         <p className="text-gray-600 text-sm tracking-tight">
//           Money back guarantee
//         </p>
//       </div>


//       {/* Feature 3 */}
//       <div className="flex flex-col items-center">
//         <div className="p-4 rounded-full mb-4">
//           <HiOutlineCreditCard className="text-xl"/>
//         </div>
//         <h4 className="tracking-tighter mb-2">
//           SECURE CHECKOUT
//         </h4>
//         <p className="text-gray-600 text-sm tracking-tight">
//           100% secured checkout process
//         </p>
//       </div>
//     </div>
//   </section>
// }

// export default FeaturesSection
import {
  HiOutlineCreditCard,
  HiShoppingBag,
} from "react-icons/hi";

import {
  HiArrowPathRoundedSquare,
  HiArrowUpRight,
} from "react-icons/hi2";

const FeaturesSection = () => {
  const features = [
    {
      id: 1,
      icon: HiShoppingBag,
      title: "FREE INTERNATIONAL SHIPPING",
      description: "On all orders over $100.00",
      gradient: "from-indigo-500 to-violet-600",
      shadow: "shadow-indigo-500/20",
      bg: "bg-indigo-50",
    },
    {
      id: 2,
      icon: HiArrowPathRoundedSquare,
      title: "45 DAYS RETURN",
      description: "Money back guarantee",
      gradient: "from-violet-500 to-purple-600",
      shadow: "shadow-purple-500/20",
      bg: "bg-purple-50",
    },
    {
      id: 3,
      icon: HiOutlineCreditCard,
      title: "SECURE CHECKOUT",
      description: "100% secured checkout process",
      gradient: "from-purple-500 to-pink-500",
      shadow: "shadow-pink-500/20",
      bg: "bg-pink-50",
    },
  ];

  return (
    <section className="relative py-20 md:py-28 px-5 md:px-8 bg-gradient-to-b from-white via-purple-50/40 to-white overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-10 left-0 w-64 h-64 bg-indigo-200/30 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-200/30 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">

          <span className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-violet-600 mb-4">
            <span className="w-7 h-[2px] auren-gradient rounded-full" />
            The Auren Promise
            <span className="w-7 h-[2px] auren-gradient rounded-full" />
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Shopping Made
            <span className="auren-gradient-text"> Better.</span>
          </h2>

          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mt-5 leading-7">
            Enjoy a seamless shopping experience with benefits
            designed to make every purchase more rewarding.
          </p>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.id}
                className="group relative p-8 md:p-10 rounded-3xl bg-white border border-gray-100 shadow-lg shadow-purple-100/40 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-200/50 hover:border-purple-200 overflow-hidden"
              >

                {/* Hover Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 via-purple-50/0 to-pink-50/0 group-hover:from-indigo-50/70 group-hover:via-purple-50/40 group-hover:to-pink-50/70 transition-all duration-500" />

                <div className="relative z-10 flex flex-col items-center text-center">

                  {/* Icon */}
                  <div
                    className={`relative w-20 h-20 rounded-2xl ${feature.bg} flex items-center justify-center mb-7 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />

                    <Icon className="relative z-10 text-4xl text-violet-700 group-hover:text-white transition-colors duration-500" />
                  </div>

                  {/* Title */}
                  <h4 className="text-sm md:text-base font-bold text-gray-900 tracking-wider mb-3 group-hover:text-violet-700 transition-colors duration-300">
                    {feature.title}
                  </h4>

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-6">
                    {feature.description}
                  </p>

                  {/* Bottom Indicator */}
                  <div
                    className={`mt-7 w-10 h-[3px] rounded-full bg-gradient-to-r ${feature.gradient} transition-all duration-500 group-hover:w-20`}
                  />

                </div>

                {/* Corner Arrow */}
                <div className="absolute top-5 right-5 text-gray-300 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500">
                  <HiArrowUpRight className="text-xl" />
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Branding */}
        <div className="mt-14 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em]">
            AUREN — Experience The Difference
          </p>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;