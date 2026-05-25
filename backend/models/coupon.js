const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
  {
    serialNo: Number,
    code: { type: String, required: true, unique: true },
    value: Number,
    usageLimit: Number,
    usageCount: Number,
    type: {
      type: String,
      enum: ["percentage", "fixed"],
    },
    applicableTLD: String,
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coupon", couponSchema);