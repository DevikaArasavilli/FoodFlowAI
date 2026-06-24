const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getFavorites,
  addFavorite,
  removeFavorite,
} = require("../controllers/favoriteController");

// Get all favorites
router.get("/", protect, getFavorites);

// Add favorite
router.post("/", protect, addFavorite);

// Remove favorite
router.delete("/:id", protect, removeFavorite);

module.exports = router;