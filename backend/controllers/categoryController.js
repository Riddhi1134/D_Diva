// import Category from "../models/Category.js";

// // CREATE CATEGORY
// export const createCategory = async (req, res) => {
//   try {
//     const category = new Category({
//       name: req.body.name,
//       image: req.file ? req.file.filename : "",
//     });

//     await category.save();
//     res.json(category);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };

// // GET ALL CATEGORIES (SAFE FIX)
// export const getCategories = async (req, res) => {
//   try {
//     const categories = await Category.find();

//     const formatted = categories.map((c) => {
//       let image = "";

//       if (typeof c.image === "string" && c.image.length > 0) {
//         image = c.image.startsWith("http")
//           ? c.image
//           : `http://localhost:8000/uploads/products/${c.image}`;
//       }

//       return {
//         _id: c._id,
//         name: c.name,
//         image,
//       };
//     });

//     res.json(formatted);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// };



import Category from "../models/Category.js";

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const category = new Category({
      name: req.body.name,
      image: req.file ? req.file.filename : "",
    });

    await category.save();
    res.json(category);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ALL CATEGORIES (SAFE FIX)
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    const formatted = categories.map((c) => {
      let image = "";

      if (typeof c.image === "string" && c.image.length > 0) {
        image = c.image.startsWith("http")
          ? c.image
          : `http://localhost:8000/uploads/products/${c.image}`;
      }

      return {
        _id: c._id,
        name: c.name,
        image,
      };
    });

    res.json(formatted);
  } catch (err) {
    res.status(500).json(err);
  }
};