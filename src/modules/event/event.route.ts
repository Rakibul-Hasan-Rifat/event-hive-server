import { Router } from "express";
import event_controllers from "./event.controller";

const eventRouter = Router();

eventRouter.post("/", event_controllers.createEvent);
eventRouter.get("/", event_controllers.getEvents);
eventRouter.get("/:id", event_controllers.getEventById);
eventRouter.patch("/:id", event_controllers.updateEvent);
eventRouter.delete("/:id", event_controllers.deleteEvent);

export default eventRouter;
