const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      default: "Saree House",
    },

    category: {
      type: String,
      required: true,
    },

    fabric: {
      type: String,
      required: true,
    },

    color: {
      type: String,
      required: true,
      trim: true,
    },

    occasion: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    description: {
      type: String,
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

// =========================
// INDEXING
// =========================

productSchema.index({
  productName: "text",
});

productSchema.index({
  category: 1,
});

productSchema.index({
  fabric: 1,
});

productSchema.index({
  color: 1,
});

productSchema.index({
  price: 1,
});

productSchema.index({
  createdAt: -1,
});

module.exports = mongoose.model(
  "Product",
  productSchema
);