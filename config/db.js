require("dotenv").config();

const pg = require("pg");

const {Pool} = pg;

var conString = `postgres://${process.env.PG_USERNAME}:${process.env.PG_PASSWORD}@localhost:${process.env.PG_PORT}/JobsQueue`;

const pool = new Pool({
    connectionString:conString
});

module.exports = pool;