import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";

import {
  FaRupeeSign,
  FaShoppingBag,
  FaChartLine,
  FaWallet,
  FaArrowUp,
  FaPlus,
  FaTrash,
  FaSyncAlt,
  FaFilter,
  FaCalendarAlt,
  FaBullseye,
  FaBoxOpen,
  FaReceipt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaChartBar,
  FaCog,
  FaChartArea,
  FaChartPie,
  FaBalanceScale,
} from "react-icons/fa";

// ============================================
// API CONFIGURATION
// ============================================

const API_URL = import.meta.env.VITE_BACKEND_URL;

const api = axios.create({
  baseURL: `${API_URL}/api/admin/financial`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ============================================
// HELPERS
// ============================================

const money = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value || 0));

const compactMoney = (value = 0) =>
  new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(Number(value || 0));

const getLocalDate = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset();

  return new Date(now.getTime() - offset * 60000)
    .toISOString()
    .slice(0, 10);
};

const initialOverview = {
  totalRevenue: 0,
  totalProductCost: 0,
  grossProfit: 0,
  totalExpenses: 0,
  netProfit: 0,
  totalOrders: 0,
};

const initialTarget = {
  profitTarget: 0,
  lossLimit: 0,
  notificationEmail: "",
  isActive: true,
};

const initialExpense = {
  title: "",
  category: "Packaging",
  amount: "",
  date: getLocalDate(),
  notes: "",
};

const chartOptions = [
  {
    id: "revenue",
    label: "Revenue & Profit",
    subtitle: "Area Chart",
    icon: FaChartArea,
  },
  {
    id: "profitLoss",
    label: "Profit & Loss",
    subtitle: "Bar Chart",
    icon: FaChartBar,
  },
  {
    id: "expenses",
    label: "Expenses",
    subtitle: "Donut Chart",
    icon: FaChartPie,
  },
  {
    id: "target",
    label: "Profit Target",
    subtitle: "Gauge Chart",
    icon: FaBullseye,
  },
  {
    id: "category",
    label: "Category Performance",
    subtitle: "Horizontal Bar",
    icon: FaBoxOpen,
  },
  {
    id: "comparison",
    label: "Target Comparison",
    subtitle: "Line Chart",
    icon: FaBalanceScale,
  },
];

const CHART_WIDTH = 800;
const CHART_HEIGHT = 320;

const formatChartLabel = (item) => item.label || item.date || "Period";

const getChartX = (index, total) => {
  if (total <= 1) return CHART_WIDTH / 2;

  return 55 + (index * (CHART_WIDTH - 100)) / (total - 1);
};

// ============================================
// GLOBAL ANIMATION STYLES
// ============================================

const FinancialAnimations = () => (
  <style>{`
    .financial-page {
      animation: financialPageEnter 0.65s ease-out both;
    }

    @keyframes financialPageEnter {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .financial-page .financial-section {
      animation: financialSectionEnter 0.65s ease-out both;
    }

    .financial-page .financial-section:nth-of-type(2) {
      animation-delay: 0.05s;
    }

    .financial-page .financial-section:nth-of-type(3) {
      animation-delay: 0.1s;
    }

    @keyframes financialSectionEnter {
      from {
        opacity: 0;
        transform: translateY(15px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .financial-page .financial-panel {
      transition:
        transform 0.3s ease,
        box-shadow 0.3s ease,
        border-color 0.3s ease;
    }

    .financial-page .financial-panel:hover {
      border-color: rgba(139, 92, 246, 0.2);
      box-shadow: 0 18px 45px rgba(65, 35, 105, 0.075);
    }

    .financial-page .summary-card {
      transition:
        transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
        box-shadow 0.35s ease,
        border-color 0.3s ease;
    }

    .financial-page .summary-card:hover {
      transform: translateY(-7px);
      box-shadow: 0 20px 45px rgba(79, 35, 125, 0.13);
      border-color: rgba(139, 92, 246, 0.2);
    }

    .financial-page button {
      transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        background-color 0.25s ease,
        border-color 0.25s ease;
    }

    .financial-page button:not(:disabled):active {
      transform: scale(0.96);
    }

    .financial-page button:disabled {
      cursor: not-allowed;
    }

    .financial-page .shine-button {
      position: relative;
      overflow: hidden;
      isolation: isolate;
    }

    .financial-page .shine-button::after {
      content: "";
      position: absolute;
      top: -50%;
      left: -110%;
      width: 55%;
      height: 200%;
      transform: rotate(25deg);
      background: rgba(255, 255, 255, 0.17);
      transition: left 0.65s ease;
      pointer-events: none;
      z-index: 1;
    }

    .financial-page .shine-button:hover::after {
      left: 150%;
    }

    .financial-page .chart-option {
      position: relative;
      overflow: hidden;
      transition:
        transform 0.3s ease,
        box-shadow 0.3s ease,
        border-color 0.3s ease,
        background 0.3s ease;
    }

    .financial-page .chart-option:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 28px rgba(124, 58, 237, 0.13);
    }

    .financial-page .chart-option.active {
      box-shadow: 0 12px 28px rgba(124, 58, 237, 0.22);
    }

    .financial-page input:not([type="checkbox"]),
    .financial-page select,
    .financial-page textarea {
      transition:
        border-color 0.25s ease,
        box-shadow 0.25s ease,
        background-color 0.25s ease;
    }

    .financial-page input:not([type="checkbox"]):focus,
    .financial-page select:focus,
    .financial-page textarea:focus {
      background-color: #fff;
      border-color: #8b5cf6;
      box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.11);
    }

    .financial-page tbody tr {
      transition: background-color 0.25s ease;
    }

    .financial-page tbody tr:hover {
      background-color: rgba(139, 92, 246, 0.045);
    }

    .financial-page tbody button:hover {
      transform: scale(1.1);
    }

    .financial-page .chart-scroll {
      scrollbar-width: thin;
      scrollbar-color: #c4b5fd #f5f3ff;
    }

    .financial-page .chart-scroll::-webkit-scrollbar {
      height: 6px;
    }

    .financial-page .chart-scroll::-webkit-scrollbar-track {
      background: #f5f3ff;
      border-radius: 20px;
    }

    .financial-page .chart-scroll::-webkit-scrollbar-thumb {
      background: #c4b5fd;
      border-radius: 20px;
    }

    .financial-page svg circle {
      transition: filter 0.2s ease;
    }

    .financial-page svg circle:hover {
      filter: drop-shadow(0 3px 6px rgba(124, 58, 237, 0.35));
    }

    .financial-page .profit-progress {
      box-shadow: 0 0 14px rgba(139, 92, 246, 0.22);
      transition: width 0.8s ease;
    }

    .financial-page .expense-form {
      animation: expenseFormEnter 0.35s ease-out both;
    }

    @keyframes expenseFormEnter {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .financial-page .financial-header {
      transition: box-shadow 0.35s ease;
    }

    .financial-page .financial-header:hover {
      box-shadow: 0 25px 55px rgba(49, 25, 78, 0.22);
    }

    .financial-page .donut-chart {
      transition: transform 0.5s ease;
    }

    .financial-page .donut-chart:hover {
      transform: rotate(8deg) scale(1.035);
    }

    .financial-page .chart-content {
      animation: chartContentEnter 0.4s ease both;
    }

    @keyframes chartContentEnter {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .financial-page *,
      .financial-page *::before,
      .financial-page *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `}</style>
);

// ============================================
// REUSABLE COMPONENTS
// ============================================

const SectionHeading = ({ title, subtitle, icon: Icon }) => (
  <div className="mb-6 flex items-start gap-3">
    {Icon && (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-lg text-white shadow-lg shadow-violet-200">
        <Icon />
      </div>
    )}

    <div>
      <h2 className="text-lg font-extrabold text-gray-900">{title}</h2>
      <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
        {subtitle}
      </p>
    </div>
  </div>
);

const SummaryCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <div className="summary-card group relative overflow-hidden rounded-3xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(35,20,65,0.05)]">
      <div
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full ${item.bg} opacity-60 blur-2xl transition-all duration-500 group-hover:scale-150`}
      />

      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            {item.label}
          </p>

          <h3
            className={`mt-4 text-xl font-black tracking-tight sm:text-2xl ${
              item.valueColor || "text-gray-900"
            }`}
          >
            {item.value}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg} ${item.color} text-xl shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
        >
          <Icon />
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-[10px] font-semibold text-gray-400">
          {item.description}
        </span>

        <span
          className={`flex items-center gap-1 text-[10px] font-bold ${item.color}`}
        >
          <FaChartLine />
          AUREN
        </span>
      </div>
    </div>
  );
};

const Panel = ({ children, className = "" }) => (
  <section
    className={`financial-panel rounded-3xl border border-white bg-white p-5 shadow-[0_8px_30px_rgba(35,20,65,0.05)] sm:p-6 ${className}`}
  >
    {children}
  </section>
);

const EmptyChart = ({
  message = "No data available for this chart.",
}) => (
  <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/40">
    <FaChartLine className="text-4xl text-violet-300" />

    <p className="mt-4 text-sm font-bold text-gray-700">{message}</p>

    <p className="mt-1 text-xs text-gray-400">
      Actual financial data will appear here.
    </p>
  </div>
);

// ============================================
// 1. REVENUE & PROFIT - AREA CHART
// ============================================

const RevenueAreaChart = ({ trends }) => {
  if (!trends.length) return <EmptyChart />;

  const series = [
    {
      key: "revenue",
      label: "Revenue",
      color: "#3B82F6",
      fill: "rgba(59,130,246,0.12)",
    },
    {
      key: "productCost",
      label: "Product Cost",
      color: "#F59E0B",
      fill: "rgba(245,158,11,0.12)",
    },
    {
      key: "grossProfit",
      label: "Gross Profit",
      color: "#10B981",
      fill: "rgba(16,185,129,0.12)",
    },
    {
      key: "netProfit",
      label: "Net Profit",
      color: "#8B5CF6",
      fill: "rgba(139,92,246,0.12)",
    },
  ];

  const maxValue = Math.max(
    1,
    ...trends.flatMap((item) =>
      series.map((s) => Math.max(0, Number(item[s.key] || 0)))
    )
  );

  const getY = (value) =>
    CHART_HEIGHT - 45 - (Math.max(0, value) / maxValue) * 235;

  const getPath = (key) =>
    trends
      .map((item, index) => {
        const x = getChartX(index, trends.length);
        const y = getY(Number(item[key] || 0));

        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  const getAreaPath = (key) => {
    const line = getPath(key);
    const firstX = getChartX(0, trends.length);
    const lastX = getChartX(trends.length - 1, trends.length);
    const bottom = CHART_HEIGHT - 45;

    return `${line} L ${lastX} ${bottom} L ${firstX} ${bottom} Z`;
  };

  return (
    <div className="chart-content">
      <div className="mb-6 flex flex-wrap gap-5">
        {series.map((item) => (
          <div key={item.key} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ background: item.color }}
            />

            <span className="text-xs font-bold text-gray-600">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="chart-scroll overflow-x-auto">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="min-w-[650px] w-full"
        >
          {[0, 1, 2, 3, 4].map((index) => {
            const y = 35 + index * 58;

            return (
              <g key={index}>
                <line
                  x1="55"
                  y1={y}
                  x2="775"
                  y2={y}
                  stroke="#E5E7EB"
                  strokeDasharray="5 5"
                />

                <text
                  x="45"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="#9CA3AF"
                >
                  {compactMoney((maxValue / 4) * (4 - index))}
                </text>
              </g>
            );
          })}

          {series.map((item) => (
            <path
              key={`${item.key}-area`}
              d={getAreaPath(item.key)}
              fill={item.fill}
            />
          ))}

          {series.map((item) => (
            <path
              key={item.key}
              d={getPath(item.key)}
              fill="none"
              stroke={item.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {series.map((item) =>
            trends.map((trend, index) => (
              <circle
                key={`${item.key}-${index}`}
                cx={getChartX(index, trends.length)}
                cy={getY(Number(trend[item.key] || 0))}
                r="5"
                fill={item.color}
                stroke="white"
                strokeWidth="2"
              >
                <title>
                  {item.label}: {money(trend[item.key])}
                </title>
              </circle>
            ))
          )}

          {trends.map((item, index) => (
            <text
              key={item.date || index}
              x={getChartX(index, trends.length)}
              y="300"
              textAnchor="middle"
              fontSize="11"
              fill="#6B7280"
            >
              {formatChartLabel(item)}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {series.map((item) => {
          const total = trends.reduce(
            (sum, trend) => sum + Number(trend[item.key] || 0),
            0
          );

          return (
            <div
              key={item.key}
              className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-50/60"
            >
              <p className="text-xs font-semibold text-gray-400">
                {item.label}
              </p>

              <p className="mt-2 text-lg font-black text-gray-800">
                {money(total)}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// 2. PROFIT & LOSS - BAR CHART
// ============================================

const ProfitLossChart = ({ trends }) => {
  if (!trends.length) return <EmptyChart />;

  const maxValue = Math.max(
    1,
    ...trends.map((item) =>
      Math.abs(Number(item.netProfit || 0))
    )
  );

  const baseline = 165;
  const chartArea = 115;

  const spacing =
    trends.length > 1
      ? (CHART_WIDTH - 100) / (trends.length - 1)
      : 0;

  const barWidth = Math.min(
    55,
    Math.max(12, spacing * 0.45 || 55)
  );

  return (
    <div className="chart-content">
      <div className="mb-5 flex flex-wrap gap-5">
        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded bg-emerald-500" />
          Profit
        </span>

        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded bg-rose-500" />
          Loss
        </span>
      </div>

      <div className="chart-scroll overflow-x-auto">
        <svg viewBox="0 0 800 340" className="min-w-[650px] w-full">
          <line
            x1="55"
            y1={baseline}
            x2="775"
            y2={baseline}
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          <text
            x="45"
            y="42"
            textAnchor="end"
            fontSize="11"
            fill="#9CA3AF"
          >
            Profit
          </text>

          <text
            x="45"
            y="300"
            textAnchor="end"
            fontSize="11"
            fill="#9CA3AF"
          >
            Loss
          </text>

          {trends.map((item, index) => {
            const value = Number(item.netProfit || 0);
            const height = (Math.abs(value) / maxValue) * chartArea;

            const centerX = getChartX(index, trends.length);
            const x = centerX - barWidth / 2;

            const y = value >= 0 ? baseline - height : baseline;

            return (
              <g key={item.date || index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(height, 2)}
                  rx="7"
                  fill={value >= 0 ? "#10B981" : "#F43F5E"}
                  className="transition-all duration-500"
                >
                  <title>
                    {formatChartLabel(item)}: {money(value)}
                  </title>
                </rect>

                <text
                  x={centerX}
                  y={value >= 0 ? y - 10 : y + height + 17}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="bold"
                  fill={value >= 0 ? "#059669" : "#E11D48"}
                >
                  {compactMoney(value)}
                </text>

                <text
                  x={centerX}
                  y="325"
                  textAnchor="middle"
                  fontSize="11"
                  fill="#6B7280"
                >
                  {formatChartLabel(item)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-5 rounded-xl bg-gray-50 p-4 transition-colors hover:bg-violet-50">
        <p className="text-xs font-semibold text-gray-400">
          Total Net Profit / Loss
        </p>

        <p className="mt-2 text-xl font-black text-gray-900">
          {money(
            trends.reduce(
              (sum, item) => sum + Number(item.netProfit || 0),
              0
            )
          )}
        </p>
      </div>
    </div>
  );
};

// ============================================
// 3. EXPENSES - DONUT CHART
// ============================================

const ExpenseDonutChart = ({ expenses }) => {
  const grouped = expenses.reduce((result, expense) => {
    const category = expense.category || "Other";

    result[category] =
      (result[category] || 0) + Number(expense.amount || 0);

    return result;
  }, {});

  const data = Object.entries(grouped)
    .map(([category, amount]) => ({ category, amount }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const total = data.reduce((sum, item) => sum + item.amount, 0);

  const colors = [
    "#8B5CF6",
    "#EC4899",
    "#3B82F6",
    "#F59E0B",
    "#10B981",
    "#F43F5E",
    "#06B6D4",
    "#64748B",
  ];

  if (!data.length || total <= 0) {
    return <EmptyChart message="No expense records available." />;
  }

  let currentPercentage = 0;

  const gradient = data
    .map((item, index) => {
      const percentage = (item.amount / total) * 100;
      const start = currentPercentage;

      currentPercentage += percentage;

      return `${colors[index % colors.length]} ${start}% ${currentPercentage}%`;
    })
    .join(", ");

  return (
    <div className="chart-content grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
      <div className="flex justify-center">
        <div
          className="donut-chart relative flex h-64 w-64 items-center justify-center rounded-full shadow-lg shadow-violet-100"
          style={{ background: `conic-gradient(${gradient})` }}
        >
          <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white shadow-inner">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Total Expenses
            </span>

            <span className="mt-2 text-xl font-black text-gray-900">
              {money(total)}
            </span>

            <span className="mt-1 text-[10px] text-gray-400">
              {data.length} Categories
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = (item.amount / total) * 100;

          return (
            <div key={item.category}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ background: colors[index % colors.length] }}
                  />

                  <span className="text-xs font-bold text-gray-700">
                    {item.category}
                  </span>
                </div>

                <span className="text-xs font-extrabold text-gray-800">
                  {money(item.amount)}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${percentage}%`,
                    background: colors[index % colors.length],
                  }}
                />
              </div>

              <p className="mt-1 text-right text-[10px] font-semibold text-gray-400">
                {percentage.toFixed(1)}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================
// 4. PROFIT TARGET - GAUGE CHART
// ============================================

const ProfitGaugeChart = ({ overview, target }) => {
  const profit = Number(overview.netProfit || 0);
  const targetValue = Number(target.profitTarget || 0);

  const achievement =
    targetValue > 0 ? (profit / targetValue) * 100 : 0;

  const progress = Math.max(0, Math.min(achievement, 100));

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const isLoss = profit < 0;

  return (
    <div className="chart-content grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center">
        <div className="relative h-64 w-64">
          <svg viewBox="0 0 240 240" className="h-full w-full -rotate-90">
            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke="#F3F0F8"
              strokeWidth="18"
            />

            <circle
              cx="120"
              cy="120"
              r={radius}
              fill="none"
              stroke={isLoss ? "#F43F5E" : "#8B5CF6"}
              strokeWidth="18"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-1000"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Achievement
            </span>

            <span className="mt-2 text-4xl font-black text-gray-900">
              {achievement.toFixed(1)}%
            </span>

            <span className="mt-1 text-[10px] font-semibold text-gray-400">
              Of Profit Target
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            Actual Net Profit
          </p>

          <p className="mt-3 text-2xl font-black text-emerald-700">
            {money(profit)}
          </p>
        </div>

        <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-100">
          <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
            Configured Profit Target
          </p>

          <p className="mt-3 text-2xl font-black text-violet-700">
            {money(targetValue)}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5 transition-all duration-300 hover:-translate-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Remaining Amount
          </p>

          <p className="mt-3 text-xl font-black text-gray-800">
            {money(Math.max(0, targetValue - profit))}
          </p>
        </div>

        {targetValue <= 0 && (
          <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-700">
            Set a profit target in Financial Settings to track your achievement.
          </p>
        )}
      </div>
    </div>
  );
};

// ============================================
// 5. CATEGORY PERFORMANCE - HORIZONTAL BAR
// ============================================

const CategoryPerformanceChart = ({ categories }) => {
  if (!categories.length) {
    return <EmptyChart message="No category performance data available." />;
  }

  const maxRevenue = Math.max(
    1,
    ...categories.map((item) => Number(item.revenue || 0))
  );

  return (
    <div className="chart-content space-y-6">
      <div className="flex flex-wrap gap-5">
        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded bg-blue-500" />
          Revenue
        </span>

        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded bg-emerald-500" />
          Gross Profit
        </span>
      </div>

      {categories.map((item) => {
        const revenue = Number(item.revenue || 0);
        const profit = Number(item.profit || 0);

        return (
          <div
            key={item.category}
            className="rounded-2xl border border-gray-100 bg-gray-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-lg"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold text-gray-800">
                {item.category}
              </p>

              <p className="text-xs font-bold text-gray-500">
                {money(revenue)}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-[10px] font-bold text-gray-400">
                  Revenue
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all duration-700"
                    style={{
                      width: `${(revenue / maxRevenue) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-16 shrink-0 text-[10px] font-bold text-gray-400">
                  Profit
                </span>

                <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      profit >= 0 ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        (Math.abs(profit) / maxRevenue) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-gray-200 pt-3">
              <span className="text-[10px] font-semibold text-gray-400">
                Product Cost: {money(item.productCost)}
              </span>

              <span className="text-[10px] font-extrabold text-emerald-600">
                Gross Profit: {money(profit)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// 6. TARGET COMPARISON - LINE CHART
// ============================================

const TargetComparisonChart = ({ trends, target }) => {
  if (!trends.length) return <EmptyChart />;

  const profitTarget = Number(target.profitTarget || 0);
  const lossLimit = -Math.abs(Number(target.lossLimit || 0));

  const values = [
    ...trends.map((item) => Number(item.netProfit || 0)),
    profitTarget,
    lossLimit,
    0,
  ];

  const minValue = Math.min(0, ...values);
  const maxValue = Math.max(1, ...values);
  const range = Math.max(1, maxValue - minValue);

  const getY = (value) =>
    35 + ((maxValue - value) / range) * 225;

  const actualPath = trends
    .map((item, index) => {
      const x = getChartX(index, trends.length);
      const y = getY(Number(item.netProfit || 0));

      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const targetPath = trends
    .map((item, index) => {
      const x = getChartX(index, trends.length);
      const y = getY(profitTarget);

      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  const lossPath = trends
    .map((item, index) => {
      const x = getChartX(index, trends.length);
      const y = getY(lossLimit);

      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className="chart-content">
      <div className="mb-6 flex flex-wrap gap-5">
        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded-full bg-violet-600" />
          Actual Net Profit
        </span>

        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          Profit Target
        </span>

        <span className="flex items-center gap-2 text-xs font-bold text-gray-600">
          <span className="h-3 w-3 rounded-full bg-rose-500" />
          Loss Limit
        </span>
      </div>

      <div className="chart-scroll overflow-x-auto">
        <svg viewBox="0 0 800 320" className="min-w-[650px] w-full">
          {[0, 1, 2, 3, 4].map((index) => {
            const value = maxValue - (range / 4) * index;
            const y = getY(value);

            return (
              <g key={index}>
                <line
                  x1="55"
                  y1={y}
                  x2="775"
                  y2={y}
                  stroke="#E5E7EB"
                  strokeDasharray="5 5"
                />

                <text
                  x="45"
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#9CA3AF"
                >
                  {compactMoney(value)}
                </text>
              </g>
            );
          })}

          <path
            d={targetPath}
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />

          <path
            d={lossPath}
            fill="none"
            stroke="#F43F5E"
            strokeWidth="2.5"
            strokeDasharray="8 5"
          />

          <path
            d={actualPath}
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {trends.map((item, index) => (
            <circle
              key={item.date || index}
              cx={getChartX(index, trends.length)}
              cy={getY(Number(item.netProfit || 0))}
              r="5"
              fill="#8B5CF6"
              stroke="white"
              strokeWidth="2"
            >
              <title>
                {formatChartLabel(item)}: {money(item.netProfit)}
              </title>
            </circle>
          ))}

          {trends.map((item, index) => (
            <text
              key={item.date || index}
              x={getChartX(index, trends.length)}
              y="300"
              textAnchor="middle"
              fontSize="11"
              fill="#6B7280"
            >
              {formatChartLabel(item)}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-violet-50 p-4 transition-all duration-300 hover:-translate-y-1">
          <p className="text-xs font-bold text-violet-500">
            Actual Profit
          </p>

          <p className="mt-2 text-lg font-black text-violet-700">
            {money(
              trends.reduce(
                (sum, item) => sum + Number(item.netProfit || 0),
                0
              )
            )}
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 p-4 transition-all duration-300 hover:-translate-y-1">
          <p className="text-xs font-bold text-emerald-500">
            Profit Target
          </p>

          <p className="mt-2 text-lg font-black text-emerald-700">
            {money(profitTarget)}
          </p>
        </div>

        <div className="rounded-xl bg-rose-50 p-4 transition-all duration-300 hover:-translate-y-1">
          <p className="text-xs font-bold text-rose-500">
            Loss Limit
          </p>

          <p className="mt-2 text-lg font-black text-rose-700">
            {money(lossLimit)}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function FinancialAnalytics() {
  const [overview, setOverview] = useState(initialOverview);
  const [trends, setTrends] = useState([]);
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [target, setTarget] = useState(initialTarget);
  const [targetForm, setTargetForm] = useState(initialTarget);

  const [gender, setGender] = useState("All");
  const [category, setCategory] = useState("All");
  const [period, setPeriod] = useState("monthly");

  const [selectedChart, setSelectedChart] = useState("revenue");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expenseForm, setExpenseForm] = useState(initialExpense);

  // Request management

  const requestIdRef = useRef(0);
  const abortControllerRef = useRef(null);
  const hasLoadedRef = useRef(false);

  // ============================================
  // FILTER PARAMETERS
  // ============================================

  const params = useMemo(() => {
    const query = new URLSearchParams();

    if (gender !== "All") query.set("gender", gender);
    if (category !== "All") query.set("category", category);
    if (startDate) query.set("startDate", startDate);
    if (endDate) query.set("endDate", endDate);

    return query.toString();
  }, [gender, category, startDate, endDate]);

  const invalidDateRange = Boolean(
    startDate && endDate && startDate > endDate
  );

  // ============================================
  // FETCH DASHBOARD DATA
  // ============================================

  const fetchDashboard = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;

    // Cancel previous pending request.

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (invalidDateRange) {
      setError("Start Date cannot be later than End Date.");
      setLoading(false);
      setRefreshing(false);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const isInitialLoad = !hasLoadedRef.current;

    if (isInitialLoad) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    setError("");

    try {
      const query = params ? `?${params}` : "";

      const [
        overviewRes,
        trendsRes,
        categoriesRes,
        expensesRes,
        targetRes,
      ] = await Promise.all([
        api.get(`/overview${query}`, {
          signal: controller.signal,
        }),

        api.get(
          `/trends${query}${query ? "&" : "?"}period=${period}`,
          {
            signal: controller.signal,
          }
        ),

        api.get(`/categories${query}`, {
          signal: controller.signal,
        }),

        api.get(`/expenses${query}`, {
          signal: controller.signal,
        }),

        api.get("/target", {
          signal: controller.signal,
        }),
      ]);

      // Ignore outdated responses.

      if (currentRequestId !== requestIdRef.current) return;

      setOverview(overviewRes.data.overview || initialOverview);
      setTrends(trendsRes.data.trends || []);
      setCategories(categoriesRes.data.categories || []);
      setExpenses(expensesRes.data.expenses || []);

      const savedTarget = targetRes.data.target || initialTarget;

      setTarget(savedTarget);
      setTargetForm(savedTarget);

      hasLoadedRef.current = true;
    } catch (err) {
      if (
        err.code === "ERR_CANCELED" ||
        err.name === "CanceledError"
      ) {
        return;
      }

      if (currentRequestId !== requestIdRef.current) return;

      console.error("Financial Analytics Error:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load financial dashboard."
      );
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [params, period, invalidDateRange]);

  useEffect(() => {
    fetchDashboard();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchDashboard]);

  // ============================================
  // ADD EXPENSE
  // ============================================

  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (!expenseForm.title.trim()) {
      alert("Please enter expense title.");
      return;
    }

    if (Number(expenseForm.amount) <= 0) {
      alert("Please enter a valid expense amount.");
      return;
    }

    try {
      setSaving(true);

      await api.post("/expenses", {
        ...expenseForm,
        amount: Number(expenseForm.amount),
      });

      setExpenseForm({
        ...initialExpense,
        date: getLocalDate(),
      });

      setShowExpenseForm(false);

      await fetchDashboard();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to add expense."
      );
    } finally {
      setSaving(false);
    }
  };

  // ============================================
  // DELETE EXPENSE
  // ============================================

  const handleDeleteExpense = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmed) return;

    try {
      setSaving(true);

      await api.delete(`/expenses/${id}`);

      await fetchDashboard();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete expense."
      );
    } finally {
      setSaving(false);
    }
  };

  // ============================================
  // SAVE FINANCIAL TARGET
  // ============================================

  const handleSaveTarget = async (e) => {
    e.preventDefault();

    if (Number(targetForm.profitTarget) < 0) {
      alert("Profit target cannot be negative.");
      return;
    }

    if (Number(targetForm.lossLimit) < 0) {
      alert("Loss limit cannot be negative.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put("/target", {
        ...targetForm,
        profitTarget: Number(targetForm.profitTarget),
        lossLimit: Number(targetForm.lossLimit),
      });

      const savedTarget = response.data.target;

      setTarget(savedTarget);
      setTargetForm(savedTarget);

      await fetchDashboard();

      alert("Financial settings updated successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to update financial settings."
      );
    } finally {
      setSaving(false);
    }
  };

  // ============================================
  // CALCULATIONS
  // ============================================

  const availableCategories = [
    ...new Set(
      categories
        .map((item) => item.category)
        .filter(Boolean)
    ),
  ];

  const profitProgress =
    Number(target.profitTarget) > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (Number(overview.netProfit || 0) /
              Number(target.profitTarget)) *
              100
          )
        )
      : 0;

  const isLoss = Number(overview.netProfit || 0) < 0;

  const summaryCards = [
    {
      label: "Total Revenue",
      value: money(overview.totalRevenue),
      description: "Total sales generated",
      icon: FaRupeeSign,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Product Cost",
      value: money(overview.totalProductCost),
      description: "Total purchase cost",
      icon: FaBoxOpen,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      label: "Gross Profit",
      value: money(overview.grossProfit),
      description: "Revenue minus product cost",
      icon: FaArrowUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Total Expenses",
      value: money(overview.totalExpenses),
      description: "Recorded business expenses",
      icon: FaWallet,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
    {
      label: "Net Profit / Loss",
      value: money(overview.netProfit),
      description: "After recorded expenses",
      icon: FaChartLine,
      color: isLoss ? "text-red-600" : "text-violet-600",
      bg: isLoss ? "bg-red-50" : "bg-violet-50",
      valueColor: isLoss ? "text-red-600" : "text-gray-900",
    },
    {
      label: "Total Orders",
      value: overview.totalOrders,
      description: "Successfully paid orders",
      icon: FaShoppingBag,
      color: "text-fuchsia-600",
      bg: "bg-fuchsia-50",
    },
  ];

  // ============================================
  // SELECTED CHART
  // ============================================

  const selectedChartInfo = chartOptions.find(
    (item) => item.id === selectedChart
  );

  const renderSelectedChart = () => {
    switch (selectedChart) {
      case "revenue":
        return <RevenueAreaChart trends={trends} />;

      case "profitLoss":
        return <ProfitLossChart trends={trends} />;

      case "expenses":
        return <ExpenseDonutChart expenses={expenses} />;

      case "target":
        return (
          <ProfitGaugeChart overview={overview} target={target} />
        );

      case "category":
        return <CategoryPerformanceChart categories={categories} />;

      case "comparison":
        return (
          <TargetComparisonChart trends={trends} target={target} />
        );

      default:
        return <RevenueAreaChart trends={trends} />;
    }
  };

  // ============================================
  // LOADING SCREEN
  // ============================================

  if (loading) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-3xl font-black text-white shadow-xl shadow-violet-200">
          A

          <div className="absolute inset-0 animate-ping rounded-3xl border-2 border-violet-400 opacity-20" />
        </div>

        <h2 className="mt-6 text-lg font-extrabold text-gray-900">
          Loading Financial Analytics
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Preparing your business financial report...
        </p>

        <div className="mt-5 h-1.5 w-40 overflow-hidden rounded-full bg-violet-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600" />
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN UI
  // ============================================

  return (
    <div className="financial-page space-y-7 pb-8">
      <FinancialAnimations />

      {/* HEADER */}

      <div className="financial-header relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#211633] via-[#35204e] to-[#54256e] p-6 text-white shadow-xl shadow-purple-950/15 sm:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />

        <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-100">
                AUREN Financial Workspace
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Financial Analytics
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-violet-100/75">
              Track your store performance, revenue, product costs,
              expenses and overall profitability from one place.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-violet-100">
              <span className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 transition hover:bg-white/20">
                <FaChartLine />
                Business Performance
              </span>

              <span className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 transition hover:bg-white/20">
                <FaCalendarAlt />
                Financial Reports
              </span>
            </div>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={refreshing}
            className="shine-button flex shrink-0 items-center justify-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white shadow-lg backdrop-blur-md hover:bg-white/20 disabled:opacity-60"
          >
            <FaSyncAlt className={refreshing ? "animate-spin" : ""} />

            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>
      </div>

      {/* ERROR */}

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
          <FaExclamationTriangle className="mt-0.5 shrink-0" />

          <div>
            <p className="font-bold">
              Unable to load financial data
            </p>

            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* FILTERS */}

      <Panel>
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <SectionHeading
            title="Financial Filters"
            subtitle="Customize your financial report."
            icon={FaFilter}
          />

          <button
            onClick={() => {
              setGender("All");
              setCategory("All");
              setPeriod("monthly");
              setStartDate("");
              setEndDate("");
            }}
            className="h-fit rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-bold text-violet-700 hover:bg-violet-100"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
              Gender
            </label>

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 outline-none"
            >
              <option value="All">All Genders</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 outline-none"
            >
              <option value="All">All Categories</option>

              {availableCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
              Chart Period
            </label>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 outline-none"
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
              Start Date
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-400">
              End Date
            </label>

            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 outline-none"
            />
          </div>
        </div>

        {invalidDateRange && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-600">
            Start Date cannot be later than End Date. Please correct the date range.
          </p>
        )}

        {refreshing && (
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-violet-600">
            <FaSyncAlt className="animate-spin" />
            Updating financial report...
          </div>
        )}
      </Panel>

      {/* FINANCIAL OVERVIEW */}

      <section className="financial-section">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-gray-900">
              Financial Overview
            </h2>

            <p className="mt-1 text-xs font-medium text-gray-500">
              Your business performance at a glance.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 sm:flex">
            <FaCheckCircle className="text-emerald-500" />

            <span className="text-[10px] font-bold text-emerald-700">
              Financial Summary
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {summaryCards.map((item) => (
            <SummaryCard key={item.label} item={item} />
          ))}
        </div>
      </section>

      {/* CHART SELECTION */}

      <Panel>
        <div className="mb-6">
          <SectionHeading
            title="Financial Charts & Analytics"
            subtitle="Select a chart to explore your business performance."
            icon={FaChartBar}
          />

          <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
            <p className="text-xs font-semibold leading-relaxed text-violet-700">
              Choose any chart below. Your selected graph will automatically
              use the current financial filters and database data.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {chartOptions.map((item) => {
            const Icon = item.icon;
            const active = selectedChart === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedChart(item.id)}
                className={`chart-option flex min-h-[112px] flex-col items-center justify-center rounded-2xl border p-3 text-center ${
                  active
                    ? "active border-violet-500 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white"
                    : "border-gray-100 bg-gray-50 text-gray-600 hover:border-violet-200 hover:bg-violet-50"
                }`}
              >
                <Icon
                  className={`mb-3 text-2xl transition-transform duration-300 ${
                    active
                      ? "scale-110 text-white"
                      : "text-violet-600"
                  }`}
                />

                <span className="text-xs font-extrabold">
                  {item.label}
                </span>

                <span
                  className={`mt-1 text-[10px] font-semibold ${
                    active ? "text-violet-100" : "text-gray-400"
                  }`}
                >
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 rounded-2xl border border-gray-100 bg-white p-4 transition-all duration-300 hover:border-violet-100 sm:p-6">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-black text-gray-900">
                {selectedChartInfo?.label}
              </h3>

              <p className="mt-1 text-xs font-medium text-gray-400">
                {selectedChartInfo?.subtitle} ·{" "}
                {period.charAt(0).toUpperCase() + period.slice(1)} Report
              </p>
            </div>

            <span className="flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 text-[10px] font-bold text-emerald-700">
              <FaCheckCircle />
              Live Financial Data
            </span>
          </div>

          <div key={selectedChart} className="chart-content">
            {renderSelectedChart()}
          </div>
        </div>
      </Panel>

      {/* CATEGORY PERFORMANCE TABLE */}

      <Panel>
        <SectionHeading
          title="Category-wise Performance"
          subtitle="Understand which product categories generate revenue and profit."
          icon={FaBoxOpen}
        />

        {categories.length === 0 ? (
          <div className="py-12 text-center">
            <FaBoxOpen className="mx-auto text-4xl text-violet-200" />

            <p className="mt-4 text-sm font-bold text-gray-600">
              No category data available
            </p>
          </div>
        ) : (
          <div className="chart-scroll overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                  <th className="pb-4 pl-3">Category</th>
                  <th className="pb-4">Revenue</th>
                  <th className="pb-4">Product Cost</th>
                  <th className="pb-4">Gross Profit</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((item) => (
                  <tr
                    key={item.category}
                    className="border-b border-gray-50"
                  >
                    <td className="py-5 pl-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition-transform duration-300 hover:rotate-6">
                          <FaBoxOpen />
                        </div>

                        <span className="text-sm font-extrabold text-gray-800">
                          {item.category}
                        </span>
                      </div>
                    </td>

                    <td className="py-5 text-sm font-bold text-blue-600">
                      {money(item.revenue)}
                    </td>

                    <td className="py-5 text-sm font-bold text-orange-500">
                      {money(item.productCost)}
                    </td>

                    <td className="py-5 text-sm font-extrabold text-emerald-600">
                      {money(item.profit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {/* PROFIT TARGET AND SETTINGS */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Panel className="relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-100 blur-3xl" />

          <div className="relative">
            <SectionHeading
              title="Profit Target Progress"
              subtitle="Monitor your business profitability goal."
              icon={FaBullseye}
            />

            <div className="mt-8 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Current Net Profit
                </p>

                <h3
                  className={`mt-2 text-2xl font-black ${
                    isLoss ? "text-red-600" : "text-emerald-600"
                  }`}
                >
                  {money(overview.netProfit)}
                </h3>
              </div>

              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Profit Target
                </p>

                <h3 className="mt-2 text-xl font-black text-gray-900">
                  {money(target.profitTarget)}
                </h3>
              </div>
            </div>

            <div className="mt-7 h-4 overflow-hidden rounded-full bg-gray-100">
              <div
                className="profit-progress h-full rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-500"
                style={{ width: `${profitProgress}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-400">
                Target Achievement
              </span>

              <span className="text-sm font-black text-violet-700">
                {profitProgress.toFixed(1)}%
              </span>
            </div>

            {target.profitTarget <= 0 && (
              <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-700">
                Set a profit target to start tracking your progress.
              </p>
            )}
          </div>
        </Panel>

        {/* FINANCIAL SETTINGS */}

        <Panel>
          <SectionHeading
            title="Financial Settings"
            subtitle="Configure profit goals, loss limits and notification email."
            icon={FaCog}
          />

          <form onSubmit={handleSaveTarget} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Profit Target (₹)
              </label>

              <input
                type="number"
                min="0"
                value={targetForm.profitTarget}
                onChange={(e) =>
                  setTargetForm({
                    ...targetForm,
                    profitTarget: e.target.value,
                  })
                }
                placeholder="Enter profit target"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Loss Limit (₹)
              </label>

              <input
                type="number"
                min="0"
                value={targetForm.lossLimit}
                onChange={(e) =>
                  setTargetForm({
                    ...targetForm,
                    lossLimit: e.target.value,
                  })
                }
                placeholder="Enter maximum loss limit"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Notification Email
              </label>

              <input
                type="email"
                value={targetForm.notificationEmail || ""}
                onChange={(e) =>
                  setTargetForm({
                    ...targetForm,
                    notificationEmail: e.target.value,
                  })
                }
                placeholder="Enter notification email"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold outline-none"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/60 p-4 transition-colors hover:bg-violet-50">
              <input
                type="checkbox"
                checked={Boolean(targetForm.isActive)}
                onChange={(e) =>
                  setTargetForm({
                    ...targetForm,
                    isActive: e.target.checked,
                  })
                }
                className="h-4 w-4 accent-violet-600"
              />

              <div>
                <p className="text-xs font-extrabold text-gray-800">
                  Enable Financial Alerts
                </p>

                <p className="mt-1 text-[10px] text-gray-500">
                  Enable the financial alert setting.
                </p>
              </div>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="shine-button flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-violet-200 hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60"
            >
              <FaCheckCircle />

              {saving ? "Saving Settings..." : "Save Financial Settings"}
            </button>
          </form>
        </Panel>
      </div>

      {/* EXPENSE MANAGEMENT */}

      <Panel>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="Expense Management"
            subtitle="Record and manage your business expenses."
            icon={FaReceipt}
          />

          <button
            onClick={() => setShowExpenseForm(!showExpenseForm)}
            className="shine-button flex h-fit items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-violet-200 hover:-translate-y-0.5"
          >
            <FaPlus />

            {showExpenseForm ? "Close Form" : "Add Expense"}
          </button>
        </div>

        {/* ADD EXPENSE FORM */}

        {showExpenseForm && (
          <form
            onSubmit={handleAddExpense}
            className="expense-form mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-violet-100 bg-violet-50/50 p-5 md:grid-cols-2"
          >
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Expense Title
              </label>

              <input
                required
                value={expenseForm.title}
                onChange={(e) =>
                  setExpenseForm({
                    ...expenseForm,
                    title: e.target.value,
                  })
                }
                placeholder="Enter expense title"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Expense Category
              </label>

              <select
                value={expenseForm.category}
                onChange={(e) =>
                  setExpenseForm({
                    ...expenseForm,
                    category: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
              >
                <option>Packaging</option>
                <option>Shipping</option>
                <option>Marketing</option>
                <option>Rent</option>
                <option>Salary</option>
                <option>Gateway Fees</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Amount (₹)
              </label>

              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={expenseForm.amount}
                onChange={(e) =>
                  setExpenseForm({
                    ...expenseForm,
                    amount: e.target.value,
                  })
                }
                placeholder="Enter amount"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Expense Date
              </label>

              <input
                required
                type="date"
                value={expenseForm.date}
                onChange={(e) =>
                  setExpenseForm({
                    ...expenseForm,
                    date: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-bold text-gray-500">
                Notes
              </label>

              <textarea
                rows="3"
                value={expenseForm.notes}
                onChange={(e) =>
                  setExpenseForm({
                    ...expenseForm,
                    notes: e.target.value,
                  })
                }
                placeholder="Additional expense details..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="shine-button flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-emerald-100 hover:-translate-y-0.5 disabled:opacity-60 md:col-span-2"
            >
              <FaPlus />

              {saving ? "Adding Expense..." : "Save Expense"}
            </button>
          </form>
        )}

        {/* EXPENSE TABLE */}

        <div className="chart-scroll mt-7 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[10px] font-extrabold uppercase tracking-wider text-gray-400">
                <th className="pb-4 pl-3">Expense</th>
                <th className="pb-4">Category</th>
                <th className="pb-4">Date</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center">
                    <FaReceipt className="mx-auto text-3xl text-violet-200" />

                    <p className="mt-3 text-sm font-bold text-gray-600">
                      No expenses recorded yet
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Add your first business expense.
                    </p>
                  </td>
                </tr>
              ) : (
                expenses.map((expense) => (
                  <tr
                    key={expense._id}
                    className="border-b border-gray-50"
                  >
                    <td className="py-5 pl-3">
                      <p className="text-sm font-extrabold text-gray-800">
                        {expense.title}
                      </p>

                      {expense.notes && (
                        <p className="mt-1 max-w-[180px] truncate text-[10px] text-gray-400">
                          {expense.notes}
                        </p>
                      )}
                    </td>

                    <td className="py-5">
                      <span className="rounded-lg bg-violet-50 px-3 py-1.5 text-[10px] font-bold text-violet-700">
                        {expense.category}
                      </span>
                    </td>

                    <td className="py-5 text-xs font-semibold text-gray-500">
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </td>

                    <td className="py-5 text-sm font-extrabold text-rose-600">
                      {money(expense.amount)}
                    </td>

                    <td className="py-5 text-center">
                      <button
                        onClick={() =>
                          handleDeleteExpense(expense._id)
                        }
                        disabled={saving}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white disabled:opacity-50"
                        title="Delete Expense"
                      >
                        <FaTrash className="text-xs" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* FOOTER */}

      <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-violet-100 bg-white/70 px-5 py-4 text-center transition-all duration-300 hover:border-violet-200 hover:shadow-lg sm:flex-row sm:text-left">
        <p className="text-[10px] font-semibold text-gray-400">
          AUREN Financial Management System
        </p>

        <p className="text-[10px] font-bold text-violet-600">
          Business Intelligence & Financial Overview
        </p>
      </div>
    </div>
  );
}