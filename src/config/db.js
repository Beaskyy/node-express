import "dotenv/config";
import pg from "pg";
import env from "./env.js";

const { Pool } = pg;

const pool = new Pool({
  connectionString: env.databaseUrl,
});

pool.on("connect", () => {
  console.log("New database connection established");
});

pool.on("error", (error) => {
  console.error("Unexpected database pool error", error);
});

export default pool;
