const express = require("express");

const {
  createFood,
  getFoods,
  bulkInsertFoods,
  getFoodsByCategory,
  getFoodsByRestaurant,
  updateFood,
deleteFood,
} = require("../controllers/foodController");

const router = express.Router();

// Create Food
router.post("/", createFood);
router.post("/bulk", bulkInsertFoods);
// Get All Foods
router.get("/", getFoods);
// Get Foods by Category
router.get("/category/:category", getFoodsByCategory);
router.get(
  "/restaurant/:restaurantName",
  getFoodsByRestaurant
);
router.put("/:id", updateFood);

router.delete("/:id", deleteFood);
module.exports = router;