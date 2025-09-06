const express = require("express");
const { MongoClient } = require("mongodb");
const app = express();

const dbName = "sigma";

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function connection() {
  await client.connect();
  const db = client.db(dbName);
  const collection = db.collection("courses");

  const result = await collection.find().toArray();
  console.log(result);
}
connection();


// app.get("/",(req,resp,next)=>{
// resp.send("<h1>Hello adarsh and diksha sharma</h1>");
// })
app.listen(3400);
