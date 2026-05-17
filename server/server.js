const dns = require("dns");
dns.setServers(["8.8.8.8","1.1.1.1"]);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoute =  require("./routes/auth");
const todoRoute = require("./routes/todo");

//get env variables
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/todos", todoRoute);

//connect to mongoDB
mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Database Connected"))
    .catch(err => console.log(err));

app.get("/", (req,res) => {
    res.send("Server is running");
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
