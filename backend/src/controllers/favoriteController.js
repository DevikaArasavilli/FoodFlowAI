const Favorite = require("../models/Favorite");

// ================= GET FAVORITES =================

const getFavorites = async (req, res) => {
  try {

    const favorites = await Favorite.find({
      user: req.user.id,
    }).populate("restaurant");

    res.status(200).json({
      success: true,
      count: favorites.length,
      favorites,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= ADD FAVORITE =================

const addFavorite = async (req, res) => {
  try {

    const { restaurantId } = req.body;

    const exists = await Favorite.findOne({
      user: req.user.id,
      restaurant: restaurantId,
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Restaurant already in favorites",
      });
    }

    const favorite = await Favorite.create({
      user: req.user.id,
      restaurant: restaurantId,
    });

    res.status(201).json({
      success: true,
      message: "Added to favorites",
      favorite,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= REMOVE FAVORITE =================

const removeFavorite = async (req, res) => {
  try {

    const favorite = await Favorite.findById(req.params.id);

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: "Favorite not found",
      });
    }

    if (favorite.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await favorite.deleteOne();

    res.status(200).json({
      success: true,
      message: "Favorite removed",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
};