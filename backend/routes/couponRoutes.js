const express = require("express");
const router = express.Router();

const Coupon = require("../models/coupon");

// ================= CREATE =================
router.post("/", async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);

    res.json(coupon);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

// ================= GET ALL =================
router.get("/", async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({
      createdAt: -1,
    });

    res.json(coupons);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

// ================= UPDATE =================
router.put("/:id", async (req, res) => {
  try {
    const updated =
      await Coupon.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updated);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;