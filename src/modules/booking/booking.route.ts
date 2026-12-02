import { Router } from "express";
import booking_controllers from "./booking.controller";

const bookingRouter = Router();

bookingRouter.post("/", booking_controllers.createBooking)
bookingRouter.get("/", booking_controllers.getAllBookings)
bookingRouter.patch("/:id/cancel", booking_controllers.cancelBooking)

export default bookingRouter;