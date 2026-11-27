import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiShoppingBag,
  FiSearch,
  FiUsers,
  FiDollarSign,
  FiHeart,
  FiShoppingCart,
  FiSmartphone,
  FiPackage,
  FiZap,
} from "react-icons/fi";

const Features = () => {
  const features = [
    {
      icon: FiUsers,
      title: "Men & Women Collections",
      description:
        "Explore dedicated fashion collections for men and women with convenient category-based navigation.",
      number: "01",
    },
    {
      icon: FiShoppingBag,
      title: "Organized Product Categories",
      description:
        "Browse top wear, bottom wear and different product collections to discover the styles you want.",
      number: "02",
    },
    {
      icon: FiSearch,
      title: "AI-Powered Product Search",
      description:
        "Discover products using an AI-powered search experience designed to make product discovery easier.",
      number: "03",
    },
    {
      icon: FiDollarSign,
      title: "Multiple Currency Support",
      description:
        "Switch between Indian Rupee (INR) and US Dollar (USD) to explore product prices in your preferred currency.",
      number: "04",
    },
    {
      icon: FiShoppingCart,
      title: "Shopping Cart",
      description:
        "Add products to your cart and manage your selected items before proceeding to checkout.",
      number: "05",
    },
    {
      icon: FiPackage,
      title: "Order Management",
      description:
        "Access your orders, view order details and follow the order confirmation experience.",
      number: "06",
    },
    {
      icon: FiHeart,
      title: "Curated Collections",
      description:
        "Explore featured collections, new arrivals and selected products showcased on the home page.",
      number: "07",
    },
    {
      icon: FiSmartphone,
      title: "Responsive Design",
      description:
        "Enjoy a modern shopping interface designed to work across desktop, tablet and mobile screens.",
      number: "08",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7ff]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171326] px-5 py-24 text-white sm:px-8 lg:py-32">

        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            <FiZap />
            The AUREN Experience
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
            Everything you need.
            <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              All in one place.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400 sm:text-lg">
            Discover the features that make AUREN a modern and convenient
            destination for online fashion shopping.
          </p>

          <Link
            to="/collections/all"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1"
          >
            Explore Products
            <FiArrowRight />
          </Link>

        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-20 text-center sm:px-8">

        <div className="mx-auto max-w-3xl">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
            What Makes AUREN Special
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Designed for a
            <span className="text-purple-600"> better shopping experience.</span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-gray-500 sm:text-base">
            From discovering products to managing your shopping cart, AUREN
            brings useful e-commerce functionalities together in a clean,
            organized and user-friendly interface.
          </p>

        </div>
      </section>

      {/* Features Grid */}
      <section className="px-5 pb-20 sm:px-8 lg:pb-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/60"
                >

                  <span className="absolute right-6 top-5 text-4xl font-black text-purple-50 transition-colors group-hover:text-purple-100">
                    {item.number}
                  </span>

                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl text-white shadow-lg shadow-purple-200 transition-transform duration-300 group-hover:scale-110">
                    <Icon />
                  </div>

                  <h3 className="relative mt-7 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="relative mt-4 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-300 group-hover:w-20" />

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Highlight Section */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              Simple. Modern. Convenient.
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Your fashion journey,
              <span className="block text-purple-600">
                made easier.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-500">
              AUREN combines product discovery, category navigation,
              shopping cart functionality and an organized checkout
              experience to help customers shop with convenience.
            </p>

            <Link
              to="/collections/all"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all hover:-translate-y-1"
            >
              Start Exploring
              <FiArrowRight />
            </Link>

          </div>

          <div className="relative">

            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-200/60 to-fuchsia-200/60 blur-2xl" />

            <div className="relative rounded-[2rem] border border-purple-100 bg-[#faf9ff] p-8 sm:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-3xl text-white shadow-lg">
                <FiShoppingBag />
              </div>

              <h3 className="mt-8 font-serif text-4xl font-bold tracking-[0.15em]">
                AUREN
              </h3>

              <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Wear Your Identity
              </p>

              <div className="my-8 h-px bg-purple-200" />

              <p className="text-lg font-semibold leading-8 text-gray-700">
                Discover new styles, explore collections and enjoy a
                convenient online shopping experience.
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#171326] px-5 py-20 text-center text-white sm:px-8">

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Ready to explore AUREN?
        </h2>

        <p className="mt-4 text-sm text-gray-400">
          Discover fashion that reflects your identity.
        </p>

        <Link
          to="/collections/all"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-purple-900/30 transition-all hover:-translate-y-1"
        >
          Shop Now
          <FiArrowRight />
        </Link>

      </section>

    </main>
  );
};

export default Features;