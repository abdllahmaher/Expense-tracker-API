const mongoose = require('mongoose')

const ExpenseSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      maxlength: [100, 'description is too long']
    },
    date: {
      type: Date,
      default: Date.now
    },
    category: {
      type: String,
      trim: true,
      default: 'Other',
      enum: ['Food', 'Transport', 'Entertainment', 'Tech', 'Health', 'Other'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      index: true,
      immutable: true,
      required: true,
    }
  },
  {
    timestamps: true,
  }
)
module.exports = mongoose.model('Expense', ExpenseSchema);

