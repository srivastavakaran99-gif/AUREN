import { useEffect, useState } from "react";

import { FaBars, FaTimes, FaStore } from "react-icons/fa";

import { Outlet, useLocation } from "react-router-dom";

import AdminSidebar from "./AdminSidebar";

const AdminLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  // Close mobile sidebar after navigation
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Close sidebar using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling while mobile sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="relative flex min-h-screen bg-[#f8f7ff]">
      {/* Background Decorative Glows */}
      <div className="pointer-events-none fixed left-[-120px] top-20 h-80 w-80 rounded-full bg-violet-300/15 blur-[120px]" />

      <div className="pointer-events-none fixed right-0 top-1/3 h-96 w-96 rounded-full bg-fuchsia-300/10 blur-[130px]" />

      {/* Mobile Overlay */}
      <div
        onClick={() => setSidebarOpen(false)}
        className={`fixed inset-0 z-[90] bg-gray-950/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isSidebarOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-[100] h-screen w-[280px] overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transform transition-transform duration-300 ease-in-out md:sticky md:top-0 md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar />
      </aside>

      {/* Main Content */}
      <div className="relative z-0 flex min-h-screen min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-violet-100 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-xl md:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleSidebar}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-200 transition-all duration-300 hover:scale-105"
              aria-label="Toggle admin sidebar"
              aria-expanded={isSidebarOpen}
            >
              {isSidebarOpen ? (
                <FaTimes className="text-lg" />
              ) : (
                <FaBars className="text-lg" />
              )}
            </button>

            <div>
              <h1 className="text-lg font-extrabold tracking-wide text-gray-900">
                AUREN
              </h1>

              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-600">
                Admin Panel
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />

            <span className="text-[10px] font-bold text-emerald-700">
              Active
            </span>
          </div>
        </header>

        {/* Desktop / Mobile Page Content */}
        <main className="relative min-w-0 flex-1 p-4 sm:p-6 lg:p-8 xl:p-10">
          {/* Content Container */}
          <div className="mx-auto w-full max-w-[1700px]">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="relative border-t border-violet-100/70 bg-white/50 px-5 py-4 backdrop-blur-xl sm:px-8">
          <div className="mx-auto flex max-w-[1700px] flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p className="text-xs font-medium text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-extrabold tracking-wide text-violet-700">
                AUREN
              </span>
              . All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
              <FaStore className="text-violet-500" />
              Store Management System
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
