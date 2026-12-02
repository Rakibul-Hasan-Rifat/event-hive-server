import { Router } from "express";
import event_controllers from "./event.controller";
import { Role } from '../../types/types';
import auth from "../../middlewares/auth.middleware";

const eventRouter = Router();

eventRouter.get("/", event_controllers.getEvents);
eventRouter.get("/:id", event_controllers.getEventById);
eventRouter.post("/", auth(Role.ORGANIZER), event_controllers.createEvent);
eventRouter.patch("/:id", auth(Role.ORGANIZER), event_controllers.updateEvent);
eventRouter.delete("/:id", auth(Role.ORGANIZER), event_controllers.deleteEvent);

export default eventRouter;
