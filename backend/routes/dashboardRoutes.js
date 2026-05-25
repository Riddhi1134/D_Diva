const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const Brand = require("../models/Brand");
const Category = require("../models/Category");

// GET DASHBOARD STATS
router.get("/stats", async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalBrands = await Brand.countDocuments();
    const totalCategories = await Category.countDocuments();

    const totalOrders = 0; // you can connect later
    const revenue = 0;

    res.json({
      totalProducts,
      totalBrands,
      totalCategories,
      totalOrders,
      revenue,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;