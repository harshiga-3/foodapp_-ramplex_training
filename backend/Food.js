const mongoose = require("mongoose");

const FoodSchema = new mongoose.Schema({
  foodname: String,
  days: Number
});

module.exports = mongoose.model("Food", FoodSchema);
