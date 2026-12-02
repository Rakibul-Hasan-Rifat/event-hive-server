import { Router } from "express";
import booking_controllers from "./booking.controller";
import auth from "../../middlewares/auth.middleware";
import { Role } from "../../types/types";

const bookingRouter = Router();

bookingRouter.post("/", auth(Role.ATTENDEE, Role.ORGANIZER), booking_controllers.createBooking)
bookingRouter.get("/", auth(Role.ATTENDEE, Role.ORGANIZER), booking_controllers.getAllBookings)
bookingRouter.patch("/:id/cancel", booking_controllers.cancelBooking)

export default bookingRouter;