const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  amount: Number,
  type: String, // income or expense
  category: String,
  date: String,
  description: String,
});

module.exports = mongoose.model("Transaction", transactionSchema);