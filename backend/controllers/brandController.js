// import Brand from "../models/Brand.js";

// // CREATE BRAND
// export const createBrand = async (req, res) => {
//   try {
//     const brand = new Brand({
//       name: req.body.name,
//       image: req.file ? req.file.filename : "",
//     });

//     await brand.save();
//     res.json(brand);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

// // GET ALL BRANDS (FULL SAFE FIX)
// export const getBrands = async (req, res) => {
//   try {
//     const brands = await Brand.find();

//     const formatted = brands.map((b) => {
//       let image = "";

//       if (typeof b.image === "string" && b.image.length > 0) {
//         image = b.image.startsWith("http")
//           ? b.image
//           : `http://localhost:8000/uploads/products/${b.image}`;
//       }

//       return {
//         _id: b._id,
//         name: b.name,
//         image,
//       };
//     });

//     res.json(formatted);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

// // DELETE
// export const deleteBrand = async (req, res) => {
//   try {
//     await Brand.findByIdAndDelete(req.params.id);
//     res.json({ message: "deleted" });
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };


import Brand from "../models/Brand.js";

// CREATE BRAND
export const createBrand = async (req, res) => {
  try {
    const brand = new Brand({
      name: req.body.name,
      image: req.file ? req.file.filename : "",
    });

    await brand.save();
    res.json(brand);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ALL BRANDS (FULL SAFE FIX)
export const getBrands = async (req, res) => {
  try {
    const brands = await Brand.find();

    const formatted = brands.map((b) => {
      let image = "";

      if (typeof b.image === "string" && b.image.length > 0) {
        image = b.image.startsWith("http")
          ? b.image
          : `http://localhost:8000/uploads/products/${b.image}`;
      }

      return {
        _id: b._id,
        name: b.name,
        image,
      };
    });

    res.json(formatted);
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE
export const deleteBrand = async (req, res) => {
  try {
    await Brand.findByIdAndDelete(req.params.id);
    res.json({ message: "deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};

