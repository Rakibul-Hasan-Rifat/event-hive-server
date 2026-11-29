import { Router } from "express";
import event_controllers from "./event.controller";

const eventRouter = Router();

eventRouter.post("/", event_controllers.createEvent);
eventRouter.get("/", event_controllers.getEvents);
eventRouter.get("/:id", event_controllers.getEventById);

export default eventRouter;
