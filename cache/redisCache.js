const {createClient} = require('redis');

const client = createClient();

const connectRedis = async()=>{
    await client.connect();
}

client.on("error",(err)=>{
   console.log("Redis CLient Error: ",err);
})

module.exports = {
 client,connectRedis
};