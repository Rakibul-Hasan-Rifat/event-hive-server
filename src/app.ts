import express, { Application } from "express";
import userRouter from "./modules/auth/auth.router";
import eventRouter from "./modules/event/event.route";
import bookingRouter from "./modules/booking/route.booking";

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

export default app;
