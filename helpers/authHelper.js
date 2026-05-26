const jwt = require("jsonwebtoken");

const createToken = (data,signature) =>{
    return jwt.sign(data,signature,{
        expiresIn:"1h"
    });
}

const verifyToken = (token,signature)=>{
    return jwt.verify(token,signature);
}

module.exports ={
    createToken,
    verifyToken
}