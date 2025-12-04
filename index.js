// index.js
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3000;

// Connect to MongoDB
const client = new MongoClient('mongodb://localhost:27017');
let todosCollection;

async function initDb() {
    await client.connect();
    const db = client.db('testdb');
    todosCollection = db.collection('todos');
    console.log("Connected to MongoDB");
}
initDb();

// GET /todo route
app.get('/todo', async (req, res) => {
    const todos = await todosCollection.find({}).toArray();
    res.json(todos);
});

app.listen(port, () => {
    console.log(`Todo service running on http://localhost:${port}`);
});
