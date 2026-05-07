const AppError = require('./appError.js')
const mongoose = require('mongoose')


const isValidUserId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
}
const isStrongPassword = (password) => {
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  return hasUpper && hasNumber && hasSpecial;
}



module.exports = {
  isValidUserId,
  isStrongPassword,
}
