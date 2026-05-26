const pool = require("../config/db");

const userModel = require("../models/userModel");

const userHelpers = require("../helpers/userHelpers");

const authHelper = require("../helpers/authHelper");

const registerUser = async (username, password) => {



    let client;
    try {
        client = await pool.connect();

        await userModel.createTable(client);

        await client.query("BEGIN");

        const password_hash = await userHelpers.hashPassword(password);

        await userModel.insertUser(client, username, password_hash);
        await client.query("COMMIT");

        return {
            success: true,
            message: "User registered successfully"
        }



    } catch (error) {
        if (client) {
            await client.query("ROLLBACK");
        }
        throw error;
    } finally {
        if (client) {
            client.release();

        }
    }


}

const loginUser = async (username, password) => {
    let client;
    try {
        client = await pool.connect();


        let storedHash = await userModel.getHashPassword(client, username);

        if (storedHash.rows.length == 0) {
            throw new Error("Invalid credentials");
        }

        let storedPass = storedHash.rows[0].password_hash;

        const verifyPassword = await userHelpers.verifyPassword(password, storedPass);

        if (verifyPassword) {
           const data = {
            "id":storedHash.rows[0].id,
            "username":username
           };

           const jwt = authHelper.createToken(data,process.env.JWT_SECRET);

           return {
            success:true,
            message:"User logged in succesfully",
            token:jwt
           }


        } else {
            throw new Error("Invalid credentials");
        }
    } catch (error) {
        throw error;
    } finally {
        if (client) {
            client.release();
        }
    }



}

module.exports = {
    registerUser,
    loginUser
}