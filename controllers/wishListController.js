const wishListModel = require("../models/wishListModel");

const createNewWishList = async (req, res) => {
  try {
    const userId = req.user.userID;
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "It is required" });
    }

    const newWishlist = await wishListModel.create({
      userId,
      name,
      items: [],
    });

    res.status(201).json({ message: "Created Successfully", newWishlist });
  } catch (error) {
    res.status(400).json({ message: "Unable to Create WishList", error });
  }
};

// =================================================================

const getAllWishLists = async (req, res) => {
  try {
    const userId = req.user.userID;

    const allWishLists = await wishListModel.find({ userId });

    res.status(200).json({ message: "Here you go", allWishLists });
  } catch (error) {
    res.status(400).json({ message: "WishList(s) not Found." });
  }
};

// =================================================================

const getEachWishListByIDAndUserID = async (req, res) => {
  const { id } = req.params.id;

  try {
    const getEachWishList = await wishListModel.findOne({
      _id: id,
      userId: req.user.userID,
    });

    if (!getEachWishList) {
      return res.status(400).json({ message: "Wishlist not Found" });
    }

    res.status(200).json({ message: "Here you go", getEachWishList });
  } catch (error) {
    res.status(400).json({ message: "Unable to fetch Wishlist" });
  }
};

// ==================================================================

const addItemsToWishList = async (req, res) => {
  try {
    const { id } = req.params;
    const { propertyID } = req.body;

    const updatedWishlist = await wishListModel.findOneAndUpdate(
      { _id: id, userId: req.user.userID },
      {
        $push: {
          items: { propertyID },
        },
      },
      { new: true }
    );

    if (!updatedWishlist) {
      return res.status(400).json({ message: "WishList Not Found" });
    }
    res
      .status(201)
      .json({ message: "Item Added Successfully", updatedWishlist });
  } catch (err) {
    res.status(400).json({ message: "Unsuccessful" });
  }
};

// =================================================================

const removeItemsFromWishlist = async (req, res) => {
  try {
    const { id } = req.params;
    const { propertyID } = req.body;

    const updatedWishlist = await wishListModel.findOneAndUpdate(
      {
        _id: id,
        userId: req.user.userID,
      },
      {
        $pull: {
          items: { propertyID },
        },
      },
      { new: true }
    );

    if (!updatedWishlist) {
      return res.status(400).json({ message: "Wishlist Not Found" });
    }

    res.status(200).json({ message: "Item Removed Successfully" });
  } catch (error) {}
};

module.exports = {
  createNewWishList,
  getAllWishLists,
  addItemsToWishList,
  removeItemsFromWishlist,
  getEachWishListByIDAndUserID,
};
