import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShoppingBag,
  FiHeart,
  FiTarget,
  FiCode,
  FiCheckCircle,
} from "react-icons/fi";

const AboutUs = () => {
  const highlights = [
    {
      icon: FiShoppingBag,
      title: "Fashion & Shopping",
      description:
        "AUREN is an e-commerce fashion platform designed to make online shopping simple, convenient and enjoyable.",
    },
    {
      icon: FiHeart,
      title: "Style & Identity",
      description:
        "We believe fashion is a way to express your personality. Explore collections that match your individual style.",
    },
    {
      icon: FiTarget,
      title: "Our Purpose",
      description:
        "Our goal is to provide a smooth and user-friendly shopping experience through a modern digital platform.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7ff] text-gray-900">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#171326] px-5 py-24 text-white sm:px-8 lg:py-32">

        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />

        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
            Discover AUREN
          </span>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
            Fashion is more than style.
            <span className="mt-2 block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              It's your identity.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Welcome to AUREN — a modern fashion e-commerce platform where
            style meets simplicity. Explore collections and discover a style
            that represents you.
          </p>

          <Link
            to="/collections/all"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-fuchsia-500/20"
          >
            Explore Collection
            <FiArrowRight />
          </Link>

        </div>
      </section>

      {/* Introduction */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              About AUREN
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              A platform created for
              <span className="block bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                your everyday style.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
              AUREN is an online fashion e-commerce platform developed to
              provide customers with a convenient way to explore and shop
              clothing collections.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
              The platform brings together different fashion categories,
              product collections and modern shopping features in one place.
              Whether you are exploring men's fashion or women's fashion,
              AUREN makes discovering products simple and accessible.
            </p>

            <div className="mt-7 space-y-4">

              {[
                "Men's and Women's Fashion Collections",
                "Easy Product Discovery and Navigation",
                "Modern and Responsive Shopping Experience",
                "Convenient Online Shopping Features",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FiCheckCircle className="shrink-0 text-lg text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          <div className="relative">

            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-violet-300/40 to-fuchsia-300/40 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-purple-100 bg-white p-8 shadow-xl sm:p-12">

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-700 to-fuchsia-600 font-serif text-5xl font-bold italic text-white shadow-lg shadow-purple-200">
                A
              </div>

              <h3 className="mt-7 font-serif text-4xl font-bold tracking-[0.18em]">
                AUREN
              </h3>

              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.4em] text-gray-400">
                Wear Your Identity
              </p>

              <div className="my-8 h-px bg-gradient-to-r from-violet-200 via-fuchsia-200 to-transparent" />

              <p className="text-lg font-semibold leading-8 text-gray-700">
                Discover your identity through fashion. Explore timeless
                styles, fresh collections, and everyday essentials.
              </p>

              <div className="mt-8 flex gap-2">
                <span className="h-2 w-12 rounded-full bg-violet-600" />
                <span className="h-2 w-6 rounded-full bg-fuchsia-500" />
                <span className="h-2 w-3 rounded-full bg-pink-400" />
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-600">
              What We Stand For
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              More than just an
              <span className="text-purple-600"> online store.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-500">
              AUREN is built around a simple idea: make discovering and
              shopping for fashion easier.
            </p>

          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-purple-100 bg-[#faf9ff] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:bg-white hover:shadow-xl hover:shadow-purple-100/60"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl text-white shadow-lg shadow-purple-200 transition-transform duration-300 group-hover:scale-110">
                    <Icon />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Developer Section */}
      <section className="relative overflow-hidden bg-[#171326] px-5 py-20 text-white sm:px-8 lg:py-24">

        <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-fuchsia-600/15 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-3xl text-violet-300">
            <FiCode />
          </div>

          <span className="mt-7 block text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Behind The Development
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Meet the Developer
          </h2>

          <h3 className="mt-6 bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl">
            Karan Srivastava
          </h3>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
            AUREN is designed and developed by Karan Srivastava as a modern
            e-commerce fashion platform. The project represents an effort
            to build a user-friendly online shopping experience with
            contemporary design and practical shopping functionalities.
          </p>

          <p className="mt-5 text-sm font-semibold text-violet-200">
            Designed with creativity. Developed with dedication.
          </p>

        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 text-center sm:px-8">

        <h2 className="text-3xl font-extrabold sm:text-4xl">
          Find your style with AUREN.
        </h2>

        <p className="mt-4 text-sm text-gray-500">
          Explore collections and discover something that feels like you.
        </p>

        <Link
          to="/collections/all"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-purple-200 transition-all hover:-translate-y-1"
        >
          Start Shopping
          <FiArrowRight />
        </Link>

      </section>

    </main>
  );
};

export default AboutUs;