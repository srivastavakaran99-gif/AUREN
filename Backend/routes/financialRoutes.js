import express from "express";
import mongoose from "mongoose";

import Order from "../models/Orders.js";
import FinancialExpense from "../models/FinancialExpense.js";
import FinancialTarget from "../models/FinancialTarget.js";

import Protect, { admin } from "../middleware/authMiddleware.js";
import checkFinancialAlerts from "../utils/financialAlertService.js";

const router = express.Router();

// ============================================
// HELPER: DATE FILTER
// ============================================

const getDateRange = (startDate, endDate) => {
  const filter = {};

  if (startDate) {
    const start = new Date(startDate);

    if (!Number.isNaN(start.getTime())) {
      start.setHours(0, 0, 0, 0);
      filter.$gte = start;
    }
  }

  if (endDate) {
    const end = new Date(endDate);

    if (!Number.isNaN(end.getTime())) {
      end.setHours(23, 59, 59, 999);
      filter.$lte = end;
    }
  }

  return Object.keys(filter).length ? filter : null;
};

// ============================================
// HELPER: CHECK DATE RANGE
// ============================================

const isWithinDateRange = (date, range) => {
  if (!range) return true;

  const value = new Date(date);

  if (range.$gte && value < range.$gte) return false;
  if (range.$lte && value > range.$lte) return false;

  return true;
};

// ============================================
// HELPER: FINANCIAL PERIOD
// ============================================

const getPeriodInfo = (date, period) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  if (period === "weekly") {
    const monday = new Date(year, month, date.getDate());
    const day = monday.getDay();

    monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);

    const key = [
      monday.getFullYear(),
      String(monday.getMonth() + 1).padStart(2, "0"),
      String(monday.getDate()).padStart(2, "0"),
    ].join("-");

    return {
      key,
      label: `Week of ${key}`,
    };
  }

  if (period === "yearly") {
    return {
      key: String(year),
      label: String(year),
    };
  }

  const key = `${year}-${String(month + 1).padStart(2, "0")}`;

  return {
    key,
    label: new Date(year, month, 1).toLocaleString("en-IN", {
      month: "short",
      year: "numeric",
    }),
  };
};

// ============================================
// HELPER: CALCULATE FINANCIAL DATA
// ============================================

const calculateFinancialData = async (query = {}) => {
  const { startDate, endDate, gender, category } = query;

  const dateRange = getDateRange(startDate, endDate);

  const orders = await Order.find({
    isPaid: true,
  }).lean();

  const expenses = await FinancialExpense.find().lean();

  let totalRevenue = 0;
  let totalProductCost = 0;
  let totalOrders = 0;

  const filteredOrders = [];

  for (const order of orders) {
    const orderDate = new Date(order.paidAt || order.createdAt);

    if (!isWithinDateRange(orderDate, dateRange)) {
      continue;
    }

    let orderRevenue = 0;
    let orderCost = 0;
    const matchingItems = [];

    for (const item of order.orderItems || []) {
      if (gender && gender !== "All" && item.gender !== gender) {
        continue;
      }

      if (category && category !== "All" && item.category !== category) {
        continue;
      }

      const quantity = Number(item.quantity || 0);
      const sellingPrice = Number(item.price || 0);
      const purchasePrice = Number(item.purchasePrice || 0);

      orderRevenue += sellingPrice * quantity;
      orderCost += purchasePrice * quantity;

      matchingItems.push(item);
    }

    if (!matchingItems.length) continue;

    totalRevenue += orderRevenue;
    totalProductCost += orderCost;
    totalOrders++;

    filteredOrders.push({
      ...order,
      orderRevenue,
      orderCost,
      orderDate,
    });
  }

  const filteredExpenses = expenses.filter((expense) =>
    isWithinDateRange(expense.date, dateRange)
  );

  const totalExpenses = filteredExpenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const grossProfit = totalRevenue - totalProductCost;
  const netProfit = grossProfit - totalExpenses;

  return {
    totalRevenue,
    totalProductCost,
    grossProfit,
    totalExpenses,
    netProfit,
    totalOrders,
    filteredOrders,
    filteredExpenses,
  };
};

// ============================================
// GET FINANCIAL OVERVIEW
// GET /api/admin/financial/overview
// ============================================

router.get("/overview", Protect, admin, async (req, res) => {
  try {
    const data = await calculateFinancialData(req.query);

    res.json({
      success: true,
      overview: {
        totalRevenue: data.totalRevenue,
        totalProductCost: data.totalProductCost,
        grossProfit: data.grossProfit,
        totalExpenses: data.totalExpenses,
        netProfit: data.netProfit,
        totalOrders: data.totalOrders,
      },
    });
  } catch (error) {
    console.error("Financial Overview Error:", error);

    res.status(500).json({
      message: "Failed to fetch financial overview",
    });
  }
});

// ============================================
// GET FINANCIAL TRENDS
// GET /api/admin/financial/trends
// ============================================

router.get("/trends", Protect, admin, async (req, res) => {
  try {
    const { period = "monthly" } = req.query;

    if (!["weekly", "monthly", "yearly"].includes(period)) {
      return res.status(400).json({
        message: "Invalid chart period",
      });
    }

    const data = await calculateFinancialData(req.query);

    let target = await FinancialTarget.findOne();

    if (!target) {
      target = await FinancialTarget.create({});
    }

    const trends = {};

    const getBucket = (date) => {
      const info = getPeriodInfo(new Date(date), period);

      if (!trends[info.key]) {
        trends[info.key] = {
          date: info.key,
          label: info.label,
          revenue: 0,
          productCost: 0,
          grossProfit: 0,
          expenses: 0,
          netProfit: 0,
          totalOrders: 0,
          profitTarget: Number(target.profitTarget || 0),
          lossLimit: -Math.abs(Number(target.lossLimit || 0)),
        };
      }

      return trends[info.key];
    };

    for (const order of data.filteredOrders) {
      const bucket = getBucket(order.orderDate);

      bucket.revenue += order.orderRevenue;
      bucket.productCost += order.orderCost;
      bucket.grossProfit += order.orderRevenue - order.orderCost;
      bucket.totalOrders += 1;
    }

    for (const expense of data.filteredExpenses) {
      const bucket = getBucket(expense.date);

      bucket.expenses += Number(expense.amount || 0);
    }

    for (const bucket of Object.values(trends)) {
      bucket.netProfit = bucket.grossProfit - bucket.expenses;
    }

    const sortedTrends = Object.values(trends).sort((a, b) =>
      a.date.localeCompare(b.date)
    );

    res.json({
      success: true,
      period,
      targets: {
        profitTarget: Number(target.profitTarget || 0),
        lossLimit: Number(target.lossLimit || 0),
        isActive: target.isActive,
      },
      trends: sortedTrends,
    });
  } catch (error) {
    console.error("Financial Trends Error:", error);

    res.status(500).json({
      message: "Failed to fetch financial trends",
    });
  }
});

// ============================================
// GET CATEGORY-WISE PROFIT
// GET /api/admin/financial/categories
// ============================================

router.get("/categories", Protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({
      isPaid: true,
    }).lean();

    const dateRange = getDateRange(
      req.query.startDate,
      req.query.endDate
    );

    const categoryData = {};

    for (const order of orders) {
      const orderDate = new Date(order.paidAt || order.createdAt);

      if (!isWithinDateRange(orderDate, dateRange)) continue;

      for (const item of order.orderItems || []) {
        if (
          req.query.gender &&
          req.query.gender !== "All" &&
          item.gender !== req.query.gender
        ) {
          continue;
        }

        if (
          req.query.category &&
          req.query.category !== "All" &&
          item.category !== req.query.category
        ) {
          continue;
        }

        const category = item.category || "Uncategorized";
        const quantity = Number(item.quantity || 0);

        const revenue = Number(item.price || 0) * quantity;
        const cost = Number(item.purchasePrice || 0) * quantity;

        if (!categoryData[category]) {
          categoryData[category] = {
            category,
            revenue: 0,
            productCost: 0,
            profit: 0,
          };
        }

        categoryData[category].revenue += revenue;
        categoryData[category].productCost += cost;
        categoryData[category].profit += revenue - cost;
      }
    }

    res.json({
      success: true,
      categories: Object.values(categoryData).sort(
        (a, b) => b.profit - a.profit
      ),
    });
  } catch (error) {
    console.error("Category Financial Error:", error);

    res.status(500).json({
      message: "Failed to fetch category data",
    });
  }
});

// ============================================
// ADD EXPENSE
// POST /api/admin/financial/expenses
// ============================================

router.post("/expenses", Protect, admin, async (req, res) => {
  try {
    const { title, category, amount, date, notes } = req.body;

    if (
      !title ||
      !category ||
      amount === undefined ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) < 0
    ) {
      return res.status(400).json({
        message: "Please provide valid expense details",
      });
    }

    const expense = await FinancialExpense.create({
      title,
      category,
      amount: Number(amount),
      date: date || new Date(),
      notes: notes || "",
      createdBy: req.user._id,
    });

    // CHECK FINANCIAL ALERTS AFTER ADDING EXPENSE
    await checkFinancialAlerts();

    res.status(201).json({
      success: true,
      expense,
    });
  } catch (error) {
    console.error("Add Expense Error:", error);

    res.status(500).json({
      message: "Failed to add expense",
    });
  }
});

// ============================================
// GET ALL EXPENSES
// GET /api/admin/financial/expenses
// ============================================

router.get("/expenses", Protect, admin, async (req, res) => {
  try {
    const dateRange = getDateRange(
      req.query.startDate,
      req.query.endDate
    );

    const expenses = await FinancialExpense.find().sort({
      date: -1,
    });

    const filteredExpenses = dateRange
      ? expenses.filter((expense) =>
          isWithinDateRange(expense.date, dateRange)
        )
      : expenses;

    res.json({
      success: true,
      expenses: filteredExpenses,
    });
  } catch (error) {
    console.error("Get Expenses Error:", error);

    res.status(500).json({
      message: "Failed to fetch expenses",
    });
  }
});

// ============================================
// DELETE EXPENSE
// DELETE /api/admin/financial/expenses/:id
// ============================================

router.delete(
  "/expenses/:id",
  Protect,
  admin,
  async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          message: "Invalid expense ID",
        });
      }

      const expense = await FinancialExpense.findById(
        req.params.id
      );

      if (!expense) {
        return res.status(404).json({
          message: "Expense not found",
        });
      }

      await expense.deleteOne();

      // RECHECK FINANCIAL CONDITION AFTER DELETING EXPENSE
      await checkFinancialAlerts();

      res.json({
        success: true,
        message: "Expense deleted successfully",
      });
    } catch (error) {
      console.error("Delete Expense Error:", error);

      res.status(500).json({
        message: "Failed to delete expense",
      });
    }
  }
);

// ============================================
// GET FINANCIAL TARGET
// GET /api/admin/financial/target
// ============================================

router.get("/target", Protect, admin, async (req, res) => {
  try {
    let target = await FinancialTarget.findOne();

    if (!target) {
      target = await FinancialTarget.create({});
    }

    res.json({
      success: true,
      target,
    });
  } catch (error) {
    console.error("Get Target Error:", error);

    res.status(500).json({
      message: "Failed to fetch financial target",
    });
  }
});

// ============================================
// UPDATE FINANCIAL TARGET
// PUT /api/admin/financial/target
// ============================================

router.put("/target", Protect, admin, async (req, res) => {
  try {
    const {
      profitTarget,
      lossLimit,
      notificationEmail,
      isActive,
    } = req.body;

    if (
      (profitTarget !== undefined &&
        (!Number.isFinite(Number(profitTarget)) ||
          Number(profitTarget) < 0)) ||
      (lossLimit !== undefined &&
        (!Number.isFinite(Number(lossLimit)) ||
          Number(lossLimit) < 0))
    ) {
      return res.status(400).json({
        message: "Profit target and loss limit must be valid amounts",
      });
    }

    let target = await FinancialTarget.findOne();

    if (!target) {
      target = new FinancialTarget();
    }

    if (profitTarget !== undefined) {
      target.profitTarget = Number(profitTarget);
    }

    if (lossLimit !== undefined) {
      target.lossLimit = Number(lossLimit);
    }

    if (notificationEmail !== undefined) {
      target.notificationEmail = notificationEmail;
    }

    if (isActive !== undefined) {
      target.isActive = isActive;
    }

    await target.save();

    // CHECK FINANCIAL ALERTS AFTER TARGET SETTINGS UPDATE
    await checkFinancialAlerts();

    res.json({
      success: true,
      target,
    });
  } catch (error) {
    console.error("Update Target Error:", error);

    res.status(500).json({
      message: "Failed to update financial target",
    });
  }
});

export default router;