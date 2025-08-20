const express = require("express");
const {
  createNewWishList,
  getAllWishLists,
  addItemsToWishList,
  removeItemsFromWishlist,
  getEachWishListByIDAndUserID,
} = require("../controllers/wishListController");

const getUserMiddleMan = require("../middleware/getUser");
const router = express.Router();

router.post("/", getUserMiddleMan, createNewWishList);

router.get("/user", getUserMiddleMan, getAllWishLists);

router.get("/user/:id", getEachWishListByIDAndUserID);

router.patch("/:id/add", getUserMiddleMan, addItemsToWishList);

router.patch("/:id/remove", getUserMiddleMan, removeItemsFromWishlist);

module.exports = router;
