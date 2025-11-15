const mongoose = require("mongoose");

const Dbconnect = async () => {
  try {
    mongoose.connect(process.env.MONGODB_URL);
    console.log("mongodb is connected");
  } catch (err) {
    console.log("mongodb is not connected", err);
  }
};

module.exports = Dbconnect;
