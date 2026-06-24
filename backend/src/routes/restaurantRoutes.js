const express = require("express");
const {
  getRestaurants,
  createRestaurant,
  bulkCreateRestaurants,
  updateRestaurant,
  deleteRestaurant,
} = require("../controllers/restaurantController");

const router = express.Router();

router.get("/", getRestaurants);
router.post("/", createRestaurant);
router.post("/bulk", bulkCreateRestaurants);
// Update Restaurant
router.put("/:id", updateRestaurant);

// Delete Restaurant
router.delete("/:id", deleteRestaurant);

module.exports = router;