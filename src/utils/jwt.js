const jwt = require('jsonwebtoken')
module.exports ={
  generateJWT: async(payload)=>{
    const token  = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'1h'});
    return token;
  }
}
