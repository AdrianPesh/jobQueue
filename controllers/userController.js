
const userService = require("../services/userService");

const userLogin = async(req,res) =>{
    try{
        const username = req.body.username;
        const password = req.body.password;

        const data = await userService.loginUser(username,password);

        return res.status(200).json(data);

        
       

    }catch(error){
      return res.status(400).json({
        success:false,
        message:error.message
      });
    }
}

const userRegister = async(req,res) =>{
    
     try{
 
        
        const username = req.body.username;
        const password = req.body.password;

      

        if(!username || !password || username.trim()==""||password.trim()==""){
           throw new Error("Username/Password not provided");
         }

        const data = await userService.registerUser(username,password);

        return res.status(200).json(data);

     }catch(error){
       

       return res.status(400).json({
        success:false,
        message:error.message
       });
     }

}

module.exports= {
    userLogin,
    userRegister
}