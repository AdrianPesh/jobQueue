const {client} = require("../cache/redisCache");


const redisClient = client;

const addJobToQueue = async(jobId) =>{


   return await redisClient.rPush(
        "JobQueue",
        jobId
    );


}

const getNextJob = async()=>{

    const job = await redisClient.lPop("JobQueue");

    if(!job){
      return null;
    }

   return JSON.parse(job);

}


module.exports = {
    addJobToQueue,
    getNextJob
}