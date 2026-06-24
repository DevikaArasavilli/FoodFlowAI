const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
description: {
  type: String,
  default: true,
},

    price: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    restaurant: {
      type: String,
      required: true,
    },

    rating: {
      type: Number,
      default: 4.5,
    },
image: {
  type: String,
  required:true,},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Food", foodSchema);