const queue = require("../queue/queueManager");

const jobModel = require("../models/jobModel");

const pool = require("../config/db");

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

const StartWorker = async () => {
    while (true) {

        let client;
        try {






            const jobId = await queue.getNextJob();
            if (!jobId) {
                await delay(1000);
                continue;
            }
            client = await pool.connect();
            await client.query("BEGIN");

            console.log(`Job with id: ${jobId} was fetched successfully`);

            await jobModel.updateJob(client, "processing", jobId, "Job in progress", new Date());

             console.log(`Job with id: ${jobId} started processing`);

           await delay(3000);

           await jobModel.updateJob(client, "finished", jobId, "Job finsihed", new Date());
            console.log(`Job with id: ${jobId} was finsihed`);

            await client.query("COMMIT");




        } catch (error) {
            if (client) {
                await client.query("ROLLBACK");
            }
            console.log(error.message);

        } finally {
            if (client) {
                client.release();
                client = null;
            }
        }
    }

}

module.exports = StartWorker;