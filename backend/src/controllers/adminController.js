const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const Food = require("../models/Food");

const getDashboardStats = async (
  req,
  res
) => {
  try {
    const totalOrders =
      await Order.countDocuments();

    const totalRestaurants =
      await Restaurant.countDocuments();

    const totalFoods =
      await Food.countDocuments();

    const pendingOrders =
      await Order.countDocuments({
        status: "Pending",
      });

    const completedOrders =
      await Order.countDocuments({
        status: "Completed",
      });

    const revenueResult =
      await Order.aggregate([
        {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: "$total",
            },
          },
        },
      ]);

    const totalRevenue =
      revenueResult.length > 0
        ? revenueResult[0]
            .totalRevenue
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue,
        totalRestaurants,
        totalFoods,
        pendingOrders,
        completedOrders,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};