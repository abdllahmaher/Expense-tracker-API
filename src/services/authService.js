const User = require('../models/User.js');
const {generateJWT}= require('../utils/jwt.js') 
const AppError = require('../utils/appError.js')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



const register = async(userData)=>{
  const {username, email, password} = userData;
    const existingUser = await User.findOne({
        $or: [{ email }, { username }]
    });
    
    if (existingUser) {
        if (existingUser.email === email) {
            throw new AppError( 409,'Email already registered');
        }
        if (existingUser.username === username) {
            throw new AppError(409,'Username already taken');
        }
    }
    const newUser = await User.create({username,email,password})
  const token = await generateJWT({id:newUser._id, email: newUser.email});
  newUser.token = token;
  return {token, user: {email: newUser.email,username: newUser.username, id: newUser._id}}
}

const login = async(userData)=>{
  const {email,password} = userData;
  const user =await User.findOne({email})
  if (!user){
    throw new AppError(401,'Invalid email or password');
  }
  const comparePassword = await bcrypt.compare(password,user.password)
    if (!comparePassword) {
    throw new AppError(401, 'Invalid email or password');
  }
  const token = await generateJWT({id:user._id, email: user.email});
  user.token = token;
  return {token, user: {email: user.email,username: user.username, id: user._id}}
}

module.exports ={
  register,
  login
}
