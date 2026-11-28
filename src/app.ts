import express, { Application } from "express";
import userRouter from "./modules/user/user.router";

const app: Application = express();

app.use(express.json());
app.use("/api/v1/auth", userRouter);

app.get("/", (req, res) => {
  console.log("Hello World!");
  res.send({
    server_name: "Event Hive",
    message: "Server is running successfully!",
  });
});

export default app;
