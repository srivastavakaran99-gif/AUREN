import mongoose from "mongoose";

const financialTargetSchema = new mongoose.Schema(
  {
    profitTarget: {
      type: Number,
      default: 0,
      min: 0,
    },

    lossLimit: {
      type: Number,
      default: 0,
      min: 0,
    },

    notificationEmail: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const FinancialTarget = mongoose.model(
  "FinancialTarget",
  financialTargetSchema
);

export default FinancialTarget;