// const express = require("express");

// const router = express.Router();

// const {
//   addProduct,
//   getProducts,
//   getSingleProduct,
//   updateProduct,
//   deleteProduct,
// } = require("../controllers/productController");


// // MULTER
// const upload = require("../middleware/uploadMiddleware");


// // =========================
// // ROUTES
// // =========================

// // ADD PRODUCT
// router.post(
//   "/",
//   upload.single("image"),
//   addProduct
// );

// // GET ALL PRODUCTS
// router.get("/", getProducts);

// // GET SINGLE PRODUCT
// router.get("/:id", getSingleProduct);

// // UPDATE PRODUCT
// router.put(
//   "/:id",
//   upload.single("image"),
//   updateProduct
// );

// // DELETE PRODUCT
// router.delete("/:id", deleteProduct);


// module.exports = router;



const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const upload = require("../middleware/uploadMiddleware");

// =========================
// ADD PRODUCT
// =========================
router.post("/", upload.single("image"), addProduct);

// =========================
// GET ALL PRODUCTS
// =========================
router.get("/", getProducts);

// =========================
// GET SINGLE PRODUCT
// =========================
router.get("/:id", getSingleProduct);

// =========================
// UPDATE PRODUCT
// =========================
router.put("/:id", upload.single("image"), updateProduct);

// =========================
// DELETE PRODUCT
// =========================
router.delete("/:id", deleteProduct);

module.exports = router;