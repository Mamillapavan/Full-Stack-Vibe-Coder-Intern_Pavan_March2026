const { MongoClient } = require("mongodb");

// ✅ Use env variable (important for deployment)
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";

// 🔥 Global cache (important for serverless)
let client;
let db;

async function getDb() {
  // ✅ Reuse existing connection
  if (db) return db;

  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }

  db = client.db("vibekit"); // DB name
  return db;
}

module.exports = { getDb };