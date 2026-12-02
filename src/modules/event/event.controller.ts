import { RequestHandler } from "express";
import event_services from "./event.service";
import { JwtPayload } from "jsonwebtoken";

const createEvent: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.insertEventIntoDb(
      (req.user as JwtPayload).id,
      req.body,
    );

    res.status(201).send({
      success: true,
      message: "Event created successfully",
      data: { ...result },
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Event creation is failed.",
      data: null,
    });
  }
};

const getEvents: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.getEventsFromDb();
    res.status(200).send({
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Request is working as expected.",
      error: {
        massage: error.message,
        stack: error.stack,
      },
    });
  }
};

const getEventById: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.getSingleEventById(
      parseInt(req.params.id as string),
    );

    res.status(200).send({
      success: true,
      message: "Event retrieved successfully",
      data: { ...result },
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Event retrieval is failed.",
      error: error.message,
    });
  }
};

const updateEvent: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.updateEventIntoDb(
      (req.user as JwtPayload).id,
      parseInt(req.params.id as string),
      req.body,
    );

    res.status(200).send({
      success: true,
      message: "Event updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "Event-updation is failed.",
      error: {
        message: error.message,
        stack: error.stack,
      },
    });
  }
};

const deleteEvent: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.deleteEventFromDb(
      (req.user as JwtPayload).id,
      parseInt(req.params.id as string),
    );

    res.status(result.statusCode).send({
      success: result.success,
      message: result.message,
      data: null,
    });
  } catch (error) {}
};

const event_controllers = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};

export default event_controllers;
