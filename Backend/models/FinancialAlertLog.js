import mongoose from "mongoose";

const financialAlertLogSchema = new mongoose.Schema(
  {
    alertType: {
      type: String,
      enum: ["profit_target", "loss_limit"],
      required: true,
    },

    periodKey: {
      type: String,
      required: true,
    },

    netProfit: {
      type: Number,
      required: true,
    },

    recipient: {
      type: String,
      required: true,
    },

    sentAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Same alert can only be sent once per month.
financialAlertLogSchema.index(
  {
    alertType: 1,
    periodKey: 1,
  },
  {
    unique: true,
  }
);

const FinancialAlertLog = mongoose.model(
  "FinancialAlertLog",
  financialAlertLogSchema
);

export default FinancialAlertLog;