const Expense = require('../models/Expense.js');
const AppError = require('../utils/appError.js')
const createExpense = async (expenseData, userId) => {
  const { amount, description, date, category } = expenseData;
  const newExpense = await Expense.create({
    amount,
    description,
    category,
    userId
  });
  return newExpense;
}

const updateExpense = async (expenseId, expenseData,userId) => {
  const expense = await Expense.findById(expenseId);
  if (!expense) {
    throw new AppError(404, 'Expense not found');
  }
  if (expense.userId.toString() !== userId) {
    throw new AppError(403, 'permission denied');
  }
    const updatedExpense = await Expense.findByIdAndUpdate(
    expenseId,
    expenseData,
    { returnDocument: 'after', runValidators: true }
  );
  return updatedExpense;
}

const deleteExpense = async (expenseId,userId) => {
  const expense = await Expense.findById(expenseId);
  if (!expense) {
    throw new AppError(404, 'Expense not found');
  }
  if (expense.userId.toString() !== userId) {
    throw new AppError(403, 'permission denied');
  }
    const deletedExpense = await Expense.findByIdAndDelete(expenseId);
  return deletedExpense;
}

const getAllExpenses = async (userId, filters = null) => {
  if (!filters) {
    const expenses = await Expense.find({ userId });
    return expenses;
  }
  const { period, startDate, endDate } = filters;
  let query = { userId };
  const now = new Date();
  switch (period) {
    case 'week':
      const weekAgo = new Date(now.setDate(now.getDate() - 7));
      query.date = { $gte: weekAgo };
      break;
    case 'month':
      const monthAgo = new Date(now.setMonth(now.getMonth() - 1));
      query.date = { $gte: monthAgo }
      break;
    case '3months':
      const threeMonthsAgo = new Date(now.setMonth(now.getMonth() - 3));
      query.date = { $gte: threeMonthsAgo }
      break;
    case 'custom':
      if (startDate && endDate) {
        query.date = {
          $gte: new Date(startDate),
          $lte: new Date(endDate)
        };
      }
      break;
  }
  const expenses = await Expense.find(query).sort({ date: -1 })
  return expenses;
}

module.exports = {
  createExpense,
  updateExpense,
  deleteExpense,
  getAllExpenses
}
