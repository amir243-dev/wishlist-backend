const mongoose = require("mongoose");

const wishListSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "RegisterModel",
    required: true,
  },

  wishListID: {
    type: Date,
    default: Date.now,
  },

  name: {
    type: String,
    required: true,
    unique: true,
  },

  items: [
    {
      propertyID: {
        type: Object,
      },
    },
  ],
});

module.exports = mongoose.model("WishList", wishListSchema);
