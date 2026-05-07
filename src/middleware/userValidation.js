const { body, validationResult ,param} = require('express-validator');
const AppError = require('../utils/appError');
const { isValidUserId, isStrongPassword } = require('../utils/validators')

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(e => ({
      field: e.param,
      message: e.msg
    }));
    return next(new AppError(400, messages));
  }
  next();
};

const validateRegisterUser = [
  body('username')
    .notEmpty().withMessage('username required')
    .isString().withMessage('username must be string')
    .trim()
    .isLength({ min: 3, max: 30 }).withMessage('username must be between 3 and 30 characters'),
  body('password')
    .notEmpty().withMessage('password required')
    .isString().withMessage('passwordmust be string')
    .isLength({ min: 6 }).withMessage('password must be at least 6 characters')
    .custom(isStrongPassword).withMessage('password must contain at least one uppercase letter, one number, and one special character'),
  body('email')
    .notEmpty().withMessage('email required')
    .isEmail()
    .withMessage('Invalid email address')
    .normalizeEmail()
  ,
  handleValidationErrors
]

const validateLoginUser = [
  body('email')
    .notEmpty().withMessage('email required')
    .isEmail()
    .withMessage('Invalid email address'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isString().withMessage('Password must be a string'),
  handleValidationErrors
];

const validateUserId = [
  param('id')
    .custom(isValidUserId).withMessage('Invalid user ID'),
  handleValidationErrors
]

module.exports = {
  validateRegisterUser,
  validateLoginUser,
  validateUserId
}
