const bcrypt =require("bcrypt");

const saltRounds = 10;

const hashPassword = async(password)=>{
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(password,salt);

    return hash;
}

const verifyPassword = async(inputPassword,storedHash)  =>{
     return await bcrypt.compare(inputPassword,storedHash);
}

module.exports = {
    hashPassword,
    verifyPassword
}