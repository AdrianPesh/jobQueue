const express = require("express");

const {connectRedis} = require("./cache/redisCache");

const jobRoute = require("./routes/jobRoute");

const userRoute = require("./routes/userRoute");

const worker = require("./workers/workerManager");

const app = express();

app.use(express.json());



app.use("/user",userRoute);

app.use("/job",jobRoute);



const connect = async()=>{

    await connectRedis();

   

app.listen(3000,function(){
    console.log("Server is running");
});

}

connect();

worker();
