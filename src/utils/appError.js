const {STATUS_TEXTS} = require('../utils/statusText.js')

class AppError extends Error {
  constructor(statusCode,message,statusText){
  super(typeof message === 'string' ? message : JSON.stringify(message));
  this.statusCode = statusCode 
  this.statusText  = statusText || STATUS_TEXTS[statusCode] || 'Error';
  }
}
module.exports = AppError;
