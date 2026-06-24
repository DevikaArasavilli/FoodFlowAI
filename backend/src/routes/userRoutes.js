const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");

const {
  getProfile,
  updateProfile,
  updateProfileImage,
  getNotificationPreferences,
  updateNotificationPreferences,
} = require("../controllers/userController");

// Get Logged-in User Profile
router.get(
  "/profile",
  protect,
  getProfile
);

// Update Logged-in User Profile
router.put(
  "/profile",
  protect,
  updateProfile
);

// Upload Profile Image
router.put(
  "/profile-image",
  protect,
  upload.single("profileImage"),
  updateProfileImage
);
// Get Notification Preferences
router.get(
  "/preferences",
  protect,
  getNotificationPreferences
);

// Update Notification Preferences
router.put(
  "/preferences",
  protect,
  updateNotificationPreferences
);

module.exports = router;