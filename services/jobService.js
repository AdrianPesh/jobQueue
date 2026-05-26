const queue = require("../queue/queueManager");

const jobModel = require("../models/jobModel");

const pool = require("../config/db");

const workerAddJob = async (user_id, type, payload) => {

    let client;

    try {
        client = await pool.connect();

        await client.query("BEGIN");

        await jobModel.createTable(client);

        

       const result = await jobModel.insertJob(client, user_id, "queued", type, JSON.stringify(payload));

     const JobId = result.rows[0].id;

        await queue.addJobToQueue(String(JobId));

        await client.query("COMMIT");

        return {
            success: true,
            message: "Job created and added to queue"
        }

    } catch (error) {
        console.log(error);
        if(client){

        await client.query("ROLLBACK");
        }
        throw error;
    } finally {
        if(client){
        client.release();
        }
    }


}

module.exports = {
    workerAddJob
}