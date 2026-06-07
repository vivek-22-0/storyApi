import { MongoClient } from "mongodb";


const client = new MongoClient(process.env.MONGODB_URL)
const db = client.db(process.env.DATABASE_NAME)
await client.connect()
console.log("databse is connected")



export {client, db}