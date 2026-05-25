// const Product = require("../models/Product");

// // =========================
// // ADD PRODUCT
// // =========================
// const addProduct = async (req, res) => {
//   try {
//     const {
//       productName,
//       brand,
//       category,
//       fabric,
//       color,
//       occasion,
//       price,
//       stock,
//       description,
//       status,
//     } = req.body;

//     // ✅ FIXED IMAGE PATH
//     const image = req.file
//       ? "/uploads/products/" + req.file.filename
//       : "";

//     const newProduct = new Product({
//       productName,
//       brand,
//       category,
//       fabric,
//       color,
//       occasion,
//       price,
//       stock,
//       description,
//       status,
//       image,
//     });

//     await newProduct.save();

//     res.status(201).json({
//       success: true,
//       message: "Product Added Successfully",
//       product: newProduct,
//     });

//   } catch (error) {
//     console.log("ADD PRODUCT ERROR:", error);

//     res.status(500).json({
//       success: false,
//       message: "Error Adding Product",
//       error: error.message,
//     });
//   }
// };

// // =========================
// // GET ALL PRODUCTS
// // =========================
// const getProducts = async (req, res) => {
//   try {
//     const {
//       search,
//       category,
//       fabric,
//       color,
//       occasion,
//       status,
//       minPrice,
//       maxPrice,
//       sort,
//       page = 1,
//       limit = 5,
//     } = req.query;

//     let query = {};

//     // SEARCH
//     if (search) {
//       query.productName = { $regex: search, $options: "i" };
//     }

//     // FILTERS
//     if (category) query.category = category;
//     if (fabric) query.fabric = fabric;
//     if (color) query.color = color;
//     if (occasion) query.occasion = occasion;
//     if (status) query.status = status;

//     // PRICE FILTER
//     if (minPrice && maxPrice) {
//       query.price = {
//         $gte: Number(minPrice),
//         $lte: Number(maxPrice),
//       };
//     }

//     // SORT
//     let sortOption = {};

//     if (sort === "low") sortOption.price = 1;
//     else if (sort === "high") sortOption.price = -1;
//     else sortOption.createdAt = -1;

//     const skip = (page - 1) * limit;

//     const products = await Product.find(query)
//       .sort(sortOption)
//       .skip(skip)
//       .limit(Number(limit));

//     const totalProducts = await Product.countDocuments(query);

//     res.status(200).json({
//       success: true,
//       totalProducts,
//       currentPage: Number(page),
//       totalPages: Math.ceil(totalProducts / limit),
//       products,
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error Fetching Products",
//       error: error.message,
//     });
//   }
// };

// // =========================
// // GET SINGLE PRODUCT
// // =========================
// const getSingleProduct = async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product Not Found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       product,
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error Fetching Product",
//       error: error.message,
//     });
//   }
// };

// // =========================
// // UPDATE PRODUCT
// // =========================
// const updateProduct = async (req, res) => {
//   try {
//     const updatedData = { ...req.body };

//     // ✅ FIXED IMAGE PATH
//     if (req.file) {
//       updatedData.image = "/uploads/products/" + req.file.filename;
//     }

//     const updatedProduct = await Product.findByIdAndUpdate(
//       req.params.id,
//       updatedData,
//       { new: true }
//     );

//     if (!updatedProduct) {
//       return res.status(404).json({
//         success: false,
//         message: "Product Not Found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Product Updated Successfully",
//       product: updatedProduct,
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error Updating Product",
//       error: error.message,
//     });
//   }
// };

// // =========================
// // DELETE PRODUCT
// // =========================
// const deleteProduct = async (req, res) => {
//   try {
//     const deletedProduct = await Product.findByIdAndDelete(req.params.id);

//     if (!deletedProduct) {
//       return res.status(404).json({
//         success: false,
//         message: "Product Not Found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Product Deleted Successfully",
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error Deleting Product",
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   addProduct,
//   getProducts,
//   getSingleProduct,
//   updateProduct,
//   deleteProduct,
// };


const Product = require("../models/Product");

// =========================
// ADD PRODUCT
// =========================
const addProduct = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : "";

    const newProduct = new Product({
      productName: req.body.productName,
      brand: req.body.brand,
      category: req.body.category,
      fabric: req.body.fabric,
      color: req.body.color,
      occasion: req.body.occasion,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      description: req.body.description,
      status: req.body.status || "Active",
      image,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding product",
      error: error.message,
    });
  }
};

// =========================
// GET ALL PRODUCTS
// =========================
const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      fabric,
      color,
      status,
      page = 1,
      limit = 8,
    } = req.query;

    let query = {};

    // SEARCH FIX
    if (search) {
      query.productName = { $regex: search, $options: "i" };
    }

    // FILTERS
    if (category) query.category = category;
    if (fabric) query.fabric = fabric;
    if (color) query.color = color;
    if (status) query.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const totalProducts = await Product.countDocuments(query);

    res.status(200).json({
      success: true,
      totalProducts,
      totalPages: Math.ceil(totalProducts / limit),
      currentPage: Number(page),
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
};

// =========================
// GET SINGLE PRODUCT
// =========================
const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
};

// =========================
// UPDATE PRODUCT
// =========================
const updateProduct = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product updated successfully",
      product: updated,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
      error: error.message,
    });
  }
};

// =========================
// DELETE PRODUCT
// =========================
const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
      error: error.message,
    });
  }
};

module.exports = {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};