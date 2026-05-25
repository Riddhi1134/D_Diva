// const express = require("express");
// const router = express.Router();

// const {
//   signup,
//   login,
//   getUsers,
//   getSingleUser,
//   addUser,
//   updateUser,
//   deleteUser,
//   toggleUserStatus,
// } = require("../controllers/authController");

// // AUTH
// router.post("/signup", signup);
// router.post("/login", login);

// // USERS
// router.get("/users", getUsers);
// router.get("/users/:id", getSingleUser);
// router.post("/users", addUser);
// router.put("/users/:id", updateUser);
// router.delete("/users/:id", deleteUser);
// router.patch("/users/:id/status", toggleUserStatus);

// module.exports = router;


const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  getUsers,
  getSingleUser,
  addUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
} = require("../controllers/authController");

// AUTH
router.post("/signup", signup);
router.post("/login", login);

// USERS
router.get("/users", getUsers);
router.get("/users/:id", getSingleUser);
router.post("/users", addUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);
router.patch("/users/:id/status", toggleUserStatus);

module.exports = router;