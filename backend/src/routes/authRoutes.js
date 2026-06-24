const express = require("express");

const {
  registerUser,
  loginUser,
  getUsers,
  deleteUser,
  changeUserRole,
  changePassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
  "/users",
  protect,
  getUsers
);

router.delete(
  "/users/:id",
  protect,
  deleteUser
);

router.put(
  "/users/:id/role",
  protect,
  changeUserRole
);

router.put(
  "/change-password",
  protect,
  changePassword
);

module.exports = router;