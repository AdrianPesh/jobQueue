const jobService = require("../services/jobService");

const AddJob = async(req,res)=>{
    try{
     const type = req.body.type;
     const payload = req.body.payload;
     const id = req.user.id;

     const data = await jobService.workerAddJob(id,type,payload);

     return res.status(200).json(data);

    }catch(error){
     return res.status(400).json({
        success:false,
        message:error.message
     });
    }

}

module.exports = {
     AddJob
};