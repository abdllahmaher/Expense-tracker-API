const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError.js'); // Fixed: 'apperror' -> 'AppError' (consistent with your class name)

const authorize = async (req, res, next) => {
  try {
    // Fixed: removed duplicate
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return next(new AppError(401, 'Authorization header missing'));
    }
    
    // Fixed: 'parts.leangth' -> 'parts.length' and 'bearer' -> 'Bearer' (case-sensitive)
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
      return next(new AppError(401, 'Invalid authorization header format. Use: Bearer <token>'));
    }
    
    const token = parts[1];
    
    // Fixed: make sure JWT_SECRET environment variable is properly named
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET); // Changed: 'jwt_secret' -> 'JWT_SECRET'
    req.user = decodedToken;
    next();
    
  } catch (err) {
    console.error('Error authorizing:', err);
    
    // Fixed: Correct JWT error names
    if (err.name === 'JsonWebTokenError') {
      return next(new AppError(401, 'Invalid token'));
    } else if (err.name === 'TokenExpiredError') {
      return next(new AppError(401, 'Token expired'));
    }
    
    next(new AppError(500, 'Authorization error'));
  }
};

module.exports = authorize;
