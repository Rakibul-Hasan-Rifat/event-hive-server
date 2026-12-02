import { RequestHandler } from "express";
import booking_services from "./booking.service";
import { JwtPayload } from 'jsonwebtoken';

const createBooking: RequestHandler = async (req, res) => {
  try {
    const result = await booking_services.insertBookingIntoDb((req.user as JwtPayload).id, req.body);

    res.status(result.statusCode).send({
      success: result.success,
      message: result.message,
      data: result.data,
    });
  } catch (error) {
    res.status(400).send({
      success: false,
      message: "Ticket booking is failed.",
    });
  }
};

const getAllBookings: RequestHandler = async (req, res) => {
  try {
    const result = await booking_services.getBookingsFromDb((req.user as JwtPayload).id);

    res.status(200).send({
      success: true,
      message: "Bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(401).send({
      success: false,
      message: "No data retrieved",
      error: {
        message: error.message
      },
    });
  }
};

const cancelBooking: RequestHandler = async (req, res) => {
    const result = await booking_services.cancelBookingIntoDb(parseInt(req.params.id as string))

    res.status(result.statusCode).send({
        success: result.success,
        message: result.message,
        data: result.data
    })
}

const booking_controllers = { createBooking, getAllBookings, cancelBooking };

export default booking_controllers;
