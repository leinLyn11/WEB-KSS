const { MongoClient } = require('mongodb');

let client = null;
let db = null;

async function connect() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  db = client.db(process.env.DB_NAME || 'klinik_sehat_sentosa');
  return db;
}

function getDb() {
  if (!db) throw new Error('Database belum terhubung.');
  return db;
}

module.exports = { connect, getDb };
