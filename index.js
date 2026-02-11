const express = require("express");
const connectDb = require("./connectDb/connectDb");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const path = require('path');


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname,"front","index.html"))
});

app.use(express.static(path.join(__dirname,"front")));

connectDb();

app.get("/biljana", (req, res) => {
  res.send("Hello Biljana 👋");
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
