const {body, query, validationResult} = require('express-validator');

const validateExpenseMiddleware = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({errors: errors.array()});
  }
  next();
}

const validateExpense = [
  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isNumeric().withMessage('Amount must be a number'),
  body('description')
    .notEmpty().withMessage('Description is required')
    .isLength({max: 100}).withMessage('Description is too long'),
  body('category')
    .optional()
    .isIn(['Food', 'Transport', 'Entertainment', 'Tech', 'Health', 'Other'])
    .withMessage('Invalid category'),
  validateExpenseMiddleware
];

const validateExpenseUpdate = [
  body('amount')
    .optional()
    .isNumeric().withMessage('Amount must be a number'),
  body('description')
    .optional()
    .isLength({max: 100}).withMessage('Description is too long'),
  body('category')
    .optional()
    .isIn(['Food', 'Transport', 'Entertainment', 'Tech', 'Health', 'Other'])
    .withMessage('Invalid category'),
  validateExpenseMiddleware
];
const validateExpenseFilters = [
  query('period')
    .optional()
    .isIn(['week', 'month', '3months', 'custom'])
    .withMessage('Period must be: week, month, 3months, or custom'),
  
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date format. Use YYYY-MM-DD')
    .custom((value, { req }) => {
      if (req.query.period === 'custom' && !value) {
        throw new Error('startDate is required when period is "custom"');
      }
      return true;
    }),
  
  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date format. Use YYYY-MM-DD')
    .custom((value, { req }) => {
      if (req.query.period === 'custom' && !value) {
        throw new Error('endDate is required when period is "custom"');
      }
      if (value && req.query.startDate) {
        const start = new Date(req.query.startDate);
        const end = new Date(value);
        if (end < start) {
          throw new Error('endDate must be after startDate');
        }
      }
      return true;
    }),
  validateExpenseMiddleware
]
module.exports = {
  validateExpense,
  validateExpenseUpdate,
  validateExpenseFilters
}
