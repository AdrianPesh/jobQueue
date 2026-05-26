const createTable = async(client) =>{
    return await client.query(`CREATE TABLE IF NOT EXISTS jobs(
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id),
        status VARCHAR(20) NOT NULL,
        type VARCHAR(20) NOT NULL,
        payload TEXT NOT NULL,
        result TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        completed_at TIMESTAMP
        );`);
}

const insertJob = async(client,user_id,status,type,payload)=>{
    return await client.query(`INSERT INTO jobs(user_id,status,type,payload) values(${user_id},'${status}','${type}','${payload}')
        RETURNING id
        ; `);
}

const updateJob = async(client,status,job_id,result,completed)=>{
    return await client.query(`UPDATE jobs 
        Set status = $1,
        result = $2,
        completed_at = $3
        Where id = $4;`,[status,result,completed,job_id]);
}



module.exports ={
    createTable,
    insertJob,
    updateJob
};