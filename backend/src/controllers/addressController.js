const Address = require("../models/Address");

// ADD ADDRESS
const addAddress = async (req, res) => {
  try {
    const address = await Address.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      address,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET MY ADDRESSES
const getMyAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({
      user: req.user.id,
    }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: addresses.length,
      addresses,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
    console.log("Current User:", req.user.id);
  }
};

// UPDATE ADDRESS
const updateAddress = async (req, res) => {
  try {
    const address =
      await Address.findOneAndUpdate(
        {
          _id: req.params.id,
          user: req.user.id,
        },
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    res.status(200).json({
      success: true,
      address,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE ADDRESS
const deleteAddress = async (req, res) => {
  try {
    const address =
      await Address.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// SET DEFAULT ADDRESS
const setDefaultAddress = async (
  req,
  res
) => {
  try {

    await Address.updateMany(
      { user: req.user.id },
      { isDefault: false }
    );

    const address =
      await Address.findOneAndUpdate(
        {
          _id: req.params.id,
          user: req.user.id,
        },
        {
          isDefault: true,
        },
        {
          new: true,
        }
      );

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    res.status(200).json({
      success: true,
      address,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  addAddress,
  getMyAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};