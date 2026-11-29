import { RequestHandler } from "express";
import event_services from "./event.service";

const createEvent: RequestHandler = async (req, res) => {
  try {
    const result = await event_services.insertEventIntoDb(req.body);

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

const getEvents : RequestHandler = async (req, res) => {
  try {
    const result = await event_services.getEventsFromDb()
     res.status(200).send({
            success: true,
            message: "Events retrieved successfully",
            data: result
        })
  } catch (error: any) {
    res.status(401).send({
            success: false,
            message: "Request is working as expected.",
            error: {
              massage: error.message,
              stack: error.stack
            }
        })
  }


}

const getEventById : RequestHandler = async (req, res) => {
    try {        
        const result = await event_services.getSingleEventById(parseInt(req.params.id as string))
    
        res.status(200).send({
            success: true,
            message: "Event retrieved successfully",
            data: { ...result }
        })
    } catch (error: any) {
        res.status(401).send({
            success: false,
            message: "Event retrieval is failed.",
            error: error.message            
        })        
    }
}

const event_controllers = { createEvent, getEvents, getEventById };

export default event_controllers;
