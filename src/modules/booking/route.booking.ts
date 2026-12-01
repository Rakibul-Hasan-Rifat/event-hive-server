import { Router } from "express";
import booking_controllers from "./controller.booking";

const bookingRouter = Router();

bookingRouter.post("/", booking_controllers.createBooking)
bookingRouter.get("/", booking_controllers.getAllBookings)
bookingRouter.patch("/:id/cancel", )

export default bookingRouter;