import express, { Application, NextFunction } from "express";
import userRouter from "./modules/auth/auth.router";
import eventRouter from "./modules/event/event.route";
import bookingRouter from "./modules/booking/booking.route";
import { Request, Response } from 'express';

const app: Application = express();

app.use(express.json());
app.use("/api/v1/auth", userRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

app.get("/", (req, res) => {
  console.log("Hello World!");
  res.send({
    server_name: "Event Hive",
    message: "Server is running successfully!",
  });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(400).send({success: false, message: err.message || "Internal Server Error"})
})

export default app;
