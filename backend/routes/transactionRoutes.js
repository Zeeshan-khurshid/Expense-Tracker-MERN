const express = require("express");
const router = express.Router();
const Transaction = require("../models/Transaction");


// Add transaction
router.post("/add", async (req, res) => {
  try {
    const { amount, type, category, userId } = req.body;

    const transaction = new Transaction({
      amount,
      type,
      category,
      userId,
    });

    await transaction.save();

    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all transactions
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;

    const data = await Transaction.find({ userId });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete transaction
router.delete("/:id", async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;