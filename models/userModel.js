const createTable = async(client)=>{
    return await client.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        username VARCHAR(20) NOT NULL,
        password_hash VARCHAR(255) NOT NULL
        );`);
}

const insertUser = async(client,username,password_hash)=>{
    return await client.query(`INSERT INTO users(username,password_hash) VALUES('${username}','${password_hash}')`);
}

const getHashPassword = async(client,username)=>{
      return await client.query(`SELECT * from users Where username = '${username}'`);
}

module.exports = {
    createTable,
    insertUser,
    getHashPassword
}