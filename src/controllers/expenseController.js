const expenseService = require('../services/expenseService.js')
const asyncWrapper = require('../middleware/asyncWrapper.js')

const addExpense = asyncWrapper(async(req,res)=>{
  const expenseData = req.body
  const userId = req.user.id
  const expense = await expenseService.createExpense(expenseData,userId)
  return res.status(201).json({
    status:'success',
    data : expense
  })
});

const updateExpense= asyncWrapper(async(req,res) =>{
  const expenseId = req.params.id;
  const expenseData = req.body;
  const userId = req.user.id
  const updatedExpense = await expenseService.updateExpense(expenseId, expenseData,userId);
  return res.status(200).json({
    status:'success',
    data: updatedExpense 
  })
});

const deleteExpense= asyncWrapper(async(req,res)  =>{
  const expenseId = req.params.id
  const userId = req.user.id
  const deletedExpense = await expenseService.deleteExpense(expenseId,userId);
  return res.status(200).json({
    status:'success',
    data:deletedExpense
  })
});

const getAllExpenses = asyncWrapper(async(req,res)=>{
  const userId = req.user.id
  const filters = req.query
  const expenses = await expenseService.getAllExpenses(userId, filters);
  return res.status(200).json({
    status:"success",
    data:expenses
  })
});

module.exports = {
  addExpense,
  updateExpense,
  deleteExpense,
  getAllExpenses
}
