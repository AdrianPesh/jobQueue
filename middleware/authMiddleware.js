require("dotenv").config();

const authHelper = require("../helpers/authHelper");

const validateAuth = function(req,res,next){
    try{
       const authHeader = req.headers.authorization;
 
      if(!authHeader){
        return res.status(401).send("Authentication required");
      }

      const token = authHeader.split(' ')[1];

      const decode = authHelper.verifyToken(token,process.env.JWT_SECRET);

      req.user = decode;

      next();


    }catch(error){
      return res.status(401).json({
        success:false,
        message:"Invalid token"
      });
    }
}

module.exports = {
    validateAuth
}