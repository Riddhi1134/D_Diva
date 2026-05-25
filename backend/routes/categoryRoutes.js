const express = require("express");
const router = express.Router();

const Category = require("../models/Category");
const upload = require("../middleware/uploadMiddleware");

// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const category = await Category.create({
      name: req.body.name,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      _id: category._id,
      name: category.name,
      image: category.image
        ? `http://localhost:8000/uploads/products/${category.image}`
        : "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();

    const formatted = categories.map((c) => ({
      _id: c._id,
      name: c.name,
      image: c.image
        ? `http://localhost:8000/uploads/products/${c.image}`
        : "",
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const update = { name: req.body.name };

    if (req.file) {
      update.image = req.file.filename;
    }

    const data = await Category.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });

    res.json({
      _id: data._id,
      name: data.name,
      image: data.image
        ? `http://localhost:8000/uploads/products/${data.image}`
        : "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;