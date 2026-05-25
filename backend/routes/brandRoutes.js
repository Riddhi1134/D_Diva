const express = require("express");
const router = express.Router();

const Brand = require("../models/Brand");
const upload = require("../middleware/uploadMiddleware");

// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const brand = await Brand.create({
      name: req.body.name,
      image: req.file ? req.file.filename : "",
    });

    res.status(201).json({
      _id: brand._id,
      name: brand.name,
      image: brand.image
        ? `http://localhost:8000/uploads/products/${brand.image}`
        : "",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET
router.get("/", async (req, res) => {
  try {
    const brands = await Brand.find();

    const formatted = brands.map((b) => ({
      _id: b._id,
      name: b.name,
      image: b.image
        ? `http://localhost:8000/uploads/products/${b.image}`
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

    const data = await Brand.findByIdAndUpdate(req.params.id, update, {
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
    await Brand.findByIdAndDelete(req.params.id);
    res.json({ message: "deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;