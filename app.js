// THE REQUIREMENTS IN RESPECTIVE VARIABLES.

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// const registerRouter = require("./routes/registerRoute");
const wishListRoute = require("./routes/wishListRoute");

// The Initailazation of node.js and the port.

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// app.use("/api/aut", registerRouter);
app.use("/api/wish", wishListRoute);

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Database is up and running");

    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  } catch (error) {
    console.error(error);
  }
};

start();
