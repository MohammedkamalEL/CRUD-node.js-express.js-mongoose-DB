//3:7
const express = require("express");
const app = express();

const tasks = require("./routes/task");
const connectDB = require("./db/connect");
require("dotenv").config();
const notFound = require("./midlewar/not-found");
const errorHandler = require('./midlewar/errorHandel')

// midlware
app.use(express.static("./public"));
app.use(express.json());

// routes
app.use("/api/v1/tasks", tasks);

// Error handeler in URL Nav
app.use(notFound);

// handel error intire app
app.use(errorHandler)

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URL);
    app.listen(
      process.env.PORT,
      console.log("server Start mohammed Kamal... ANd DB...")
    );
  } catch (error) {
    console.log("error", error);
  }
};

start();
