import mongoose from "mongoose";
import Transaction from "../models/Transaction.js";

const categories = [
  "Salary",
  "Freelance",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Other",
];

const validateTransaction = (data) => {
  if (data.title !== undefined && !String(data.title).trim()) {
    return "Title cannot be empty";
  }

  if (
    data.amount !== undefined &&
    (!Number.isFinite(Number(data.amount)) || Number(data.amount) <= 0)
  ) {
    return "Amount must be a positive number";
  }

  if (data.type !== undefined && !["income", "expense"].includes(data.type)) {
    return "Type must be income or expense";
  }

  if (data.category !== undefined && !categories.includes(data.category)) {
    return "Please select a valid category";
  }

  if (data.date !== undefined && Number.isNaN(new Date(data.date).getTime())) {
    return "Please provide a valid date";
  }

  return null;
};

export const createTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;
    const validationError = validateTransaction({ title, amount, type, category, date });

    if (!title || amount === undefined || !type) {
      return res.status(400).json({ message: "Please provide title, amount and type" });
    }

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const transaction = await Transaction.create({
      title: title.trim(),
      amount: Number(amount),
      type,
      category: category || "Other",
      date: date || new Date(),
      user: req.user._id,
    });

    return res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    console.error("Create transaction error:", error.message);
    return res.status(500).json({ message: "Unable to create transaction" });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({
      date: -1,
      createdAt: -1,
    });

    return res.status(200).json({ transactions });
  } catch (error) {
    console.error("Get transactions error:", error.message);
    return res.status(500).json({ message: "Unable to load transactions" });
  }
};

export const updateTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;
    const validationError = validateTransaction({ title, amount, type, category, date });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid transaction ID" });
    }

    const updateData = {
      ...(title !== undefined && { title: title.trim() }),
      ...(amount !== undefined && { amount: Number(amount) }),
      ...(type !== undefined && { type }),
      ...(category !== undefined && { category }),
      ...(date !== undefined && { date: new Date(date) }),
    };

    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    return res.status(200).json({
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    console.error("Update transaction error:", error.message);
    return res.status(500).json({ message: "Unable to update transaction" });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid transaction ID" });
    }

    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    return res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    console.error("Delete transaction error:", error.message);
    return res.status(500).json({ message: "Unable to delete transaction" });
  }
};
