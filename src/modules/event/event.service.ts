import pool from "../../config/db";
import { BookingStatus } from "../../types/types";
import IBooking from "../booking/booking.interface";
import IEvent from "./event.interface";

const insertEventIntoDb = async (
  organizer_id: number,
  payload: Pick<
    IEvent,
    | "title"
    | "description"
    | "category"
    | "date"
    | "location"
    | "total_seats"
    | "price"
  >,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;
  const response = await pool.query(
    `
                INSERT INTO events 
                    (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
                    VALUES
                    ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                    RETURNING *
            `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      organizer_id,
    ],
  );

  console.log(response.rows[0]);

  return response.rows[0];
};

const getEventsFromDb = async () => {
  const response = await pool.query(`
      SELECT * FROM events
    `);

  return response.rows;
};

const getSingleEventById = async (id: number) => {
  const response = await pool.query(
    `
            SELECT e.*, json_build_object('id', u.id, 'name', u.name, 'email', u.email) AS organizer
            FROM events e 
            JOIN users u 
            ON e.organizer_id = u.id WHERE e.id = $1 
        `,
    [id],
  );

  return response.rows[0];
};

const updateEventIntoDb = async (
  organizer_id: number,
  event_id: number,
  payload: Partial<IEvent>,
) => {
  const event: IEvent = (
    await pool.query(`SELECT * FROM events WHERE id = $1`, [event_id])
  ).rows[0];

  if (!event) {
    return {
      success: false,
      statusCode: 404,
      message: "No event is found with this id.",
      data: null,
    };
  }

  if (organizer_id !== event.organizer_id) {
    return {
      success: false,
      statusCode: 403,
      message: "The organizer of the event can update",
      data: null,
    };
  }

  const { title, description, category, date, location, price, total_seats } =
    payload;

  console.log(payload);

  const response = await pool.query(
    `
      UPDATE events as e 
      SET 
        title = COALESCE($1, e.title), 
        description = COALESCE($2, e.description),
        category = COALESCE($3, e.category),
        date = COALESCE($4, e.date),
        location = COALESCE($5, e.location),
        total_seats = COALESCE($6, e.total_seats),
        price = COALESCE($7, e.price)
      WHERE id = $8
      RETURNING *
    `,
    [
      title || null,
      description || null,
      category || null,
      date || null,
      location || null,
      total_seats || null,
      price || null,
      event_id,
    ],
  );

  return {
    success: true,
    statusCode: 200,
    message: "Event updated successfully",
    data: response.rows[0],
  };
};

const deleteEventFromDb = async (organizer_id: number, event_id: number) => {
  const event: IEvent | undefined = (
    await pool.query(
      `
      SELECT * FROM events WHERE id = $1
    `,
      [event_id],
    )
  ).rows[0];

  if (!event) {
    return {
      success: false,
      statusCode: 404,
      message: "Event is not found to delete.",

    };
  }

  if (organizer_id !== event.organizer_id) {
    return {
      success: false,
      statusCode: 403,
      message: "You are not authorized to delete this event.",

    };
  }

  const booking: IBooking | undefined = (
    await pool.query(
      `
      SELECT * FROM bookings WHERE event_id = $1 AND status = $2
    `,
      [event_id, BookingStatus.CONFIRMED],
    )
  ).rows[0];

  if (booking) {
    return {
      success: false,
      statusCode: 400,
      message:
        "Deletion of the event is failed because of having bookings of it",

    };
  }

  await pool.query(
    `
      DELETE FROM events WHERE id = $1
    `,
    [event_id],
  );

  return {
    success: true,
    statusCode: 200,
    message: "Event deleted successfully",
  };
};

const event_services = {
  insertEventIntoDb,
  getEventsFromDb,
  getSingleEventById,
  updateEventIntoDb,
  deleteEventFromDb,
};

export default event_services;
