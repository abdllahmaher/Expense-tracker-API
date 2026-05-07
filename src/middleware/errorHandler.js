const AppError = require('../utils/appError.js')
const mongoose = require('mongoose')

const errorHandler = (err,req,res,next)=>{
  console.log('===ERROR===',err)
  if(err instanceof mongoose.Error.ValidationError){
    const messages = Object.values(err.errors).map(val => val.message)
    return res.status(400).json({
      status:'fail',
      message:messages.join(', ')
    })
  }
  if(err instanceof mongoose.Error.CastError){
    return res.status(400).json({
      status:'fail',
      message:`Invalid ${err.path}: ${err.value}`
    })
  }

  if(err instanceof AppError){
    return res.status(err.statusCode).json({
      status:err.statusText,
      message:err.message
    })
  }
  console.error('Unhandled error:', err);
  res.status(500).json({
    status:'error',
    message:'An unexpected error occurred'
  })
  
}
module.exports = errorHandler
