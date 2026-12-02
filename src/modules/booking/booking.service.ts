import pool from "../../config/db";
import IEvent from "../event/event.interface";
import IBooking from "./booking.interface";

const insertBookingIntoDb = async (
  attendee_id: number,
  payload: Pick<IBooking, "event_id" | "tickets_booked">,
) => {
  const { event_id, tickets_booked } = payload;

  const event: IEvent = (
    await pool.query(`SELECT * FROM events WHERE id = $1`, [event_id])
  ).rows[0];

  if (!event) {
    return {
      success: false,
      statusCode: 404,
      message: `Event with id ${event_id} is not found.`,
      data: null,
    };
  }

  if (attendee_id === event.organizer_id) {
    return {
      success: false,
      statusCode: 403,
      message: "Organizer can't book his own event.",
      data: null,
    };
  }

  if (new Date(event.date) < new Date()) {
    return {
      success: false,
      statusCode: 400,
      message: `Event with id ${event_id} is no more to register.`,
      data: null,
    };
  }

  if (event.available_seats < tickets_booked) {
    return {
      success: false,
      statusCode: 400,
      message: "Insufficient seats",
      data: null,
    };
  }

  const total_price = event.price * tickets_booked;

  const inserted_booking: IBooking = (
    await pool.query(
      `
            INSERT INTO bookings 
                (event_id, attendee_id, tickets_booked, total_price) 
            VALUES 
                ($1, $2, $3, $4)
            RETURNING *
        `,
      [event_id, attendee_id, tickets_booked, total_price],
    )
  ).rows[0];

  if (inserted_booking) {
    await pool.query(
      `
            UPDATE events 
            SET available_seats = $1
        `,
      [event.available_seats - inserted_booking.tickets_booked],
    );
  }

  return {
    success: true,
    statusCode: 201,
    message: "Tickets booked successfully",
    data: inserted_booking,
  };
};

const getBookingsFromDb = async (attendee_id: number) => {
  const response = await pool.query(
    `
            SELECT 
                b.id, b.tickets_booked, b.total_price, b.status, b.created_at,
                json_build_object(
                    'id', e.id,
                    'title', e.title,
                    'date', e.date,
                    'location', e.location)
                AS event
            FROM bookings b
            JOIN events e
            ON b.event_id = e.id
            WHERE b.attendee_id = $1
            ORDER BY created_at DESC
        `,
    [attendee_id],
  );

  return response.rows;
};

const cancelBookingIntoDb = async (id: number) => {
  const booking: (IBooking & IEvent) | undefined = (
    await pool.query(
      `
            SELECT * FROM bookings b JOIN events e ON b.event_id = e.id WHERE id = $1
        `,
      [id],
    )
  ).rows[0];

  if (!booking) {
    return {
      success: false,
      statusCode: 404,
      message: "Booking not found.",
      data: null,
    };
  }

  if (booking.status === "cancelled") {
    return {
      success: false,
      statusCode: 409,
      message: "Booking is already cancelled.",
      data: null,
    };
  }

  if (new Date(booking.date) < new Date()) {
    return {
      success: false,
      statusCode: 400,
      message: "Booking cannot be cancelled after the event has started.",
      data: null,
    };
  }

  const updated_booking: IBooking = (
    await pool.query(
      `
                UPDATE bookings SET status = 'cancelled' WHERE id = $1 RETURNING *
            `,
      [id],
    )
  ).rows[0];

  if (updated_booking.status !== "cancelled") {
    return {
      success: false,
      statusCode: 400,
      message: "Booking hasn't been cancelled yet for some reason.",
      data: null,
    };
  }

  const updated_event = (
    await pool.query(
      `
        UPDATE events 
        SET available_seats = available_seats + $1 
        WHERE id = $2
        RETURNING *
    `,
      [updated_booking.tickets_booked, updated_booking.event_id],
    )
  ).rows[0];

  return {
    success: true,
    statusCode: 200,
    message: "Booking cancelled successfully",
    data: { booking: updated_booking, event: updated_event },
  };
};

const booking_services = {
  insertBookingIntoDb,
  getBookingsFromDb,
  cancelBookingIntoDb,
};

export default booking_services;
