const express = require('express');
const expenseController = require('../controllers/expenseController.js')
const authorize = require('../middleware/auth.js')
const {validateExpense,validateExpenseUpdate,validateExpenseFilters} = require('../middleware/expenseValidation.js')
const router = express.Router();

router.use(authorize)
// Create a new expense
router.post('/' ,validateExpense, expenseController.addExpense);

// Get all expenses
router.get('/',validateExpenseFilters ,expenseController.getAllExpenses);

// Update an expense by ID
router.put('/:id', validateExpenseUpdate, expenseController.updateExpense);

// Delete an expense by ID
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;
