// const express = require("express");
// const router = express.Router();
// const Order = require("../models/Order");

// // GET ALL ORDERS
// router.get("/", async (req, res) => {
//   const data = await Order.find()
//     .populate("user")
//     .populate("products.productId");

//   res.json(data);
// });

// // CREATE ORDER
// router.post("/", async (req, res) => {
//   const order = await Order.create(req.body);
//   res.json(order);
// });

// module.exports = router;



const express = require("express");

const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getSingleOrder,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

router.post("/", createOrder);
// ============================
// GET ALL ORDERS
// ============================
router.get("/", getAllOrders);


// ============================
// GET SINGLE ORDER
// ============================
router.get("/:id", getSingleOrder);


// ============================
// UPDATE ORDER STATUS
// ============================
router.put("/:id/status", updateOrderStatus);


// ============================
// DELETE ORDER
// ============================
router.delete("/:id", deleteOrder);


module.exports = router;