import express, { Application } from "express";

const app: Application = express();

app.get("/", (req, res) => {
  console.log("Hello World!");
  res.send({
    server_name: "Event Hive",
    message: "Server is running successfully!",
  });
});

export default app;
