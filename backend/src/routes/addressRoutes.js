const express = require("express");

const {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} = require("../controllers/addressController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  addAddress
);

router.get(
  "/",
  protect,
  getMyAddresses
);

router.put(
  "/:id",
  protect,
  updateAddress
);

router.delete(
  "/:id",
  protect,
  deleteAddress
);

router.put(
  "/default/:id",
  protect,
  setDefaultAddress
);

module.exports = router;