import pool from "../../config/db";
import IEvent from "./event.interface";

const insertEventIntoDb = async (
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
      1,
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

const updateEventIntoDb = async (id: number, payload: Partial<IEvent>) => {
  const event = (await pool.query(`SELECT * FROM events WHERE id = $1`, [id]))
    .rows[0];

  if (!event) throw new Error("Not Found!");

  const {
    title,
    description,
    category,
    date,
    location,
    price,
    total_seats,
    available_seats,
  } = payload;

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
        price = COALESCE($8, e.price)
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
    ],
  );

  return response.rows[0];
};

const deleteEventFromDb = async (id: number) => {
  await pool.query(
    `
      DELETE FROM event WHERE id = $1
    `,
    [id],
  );

  return null;
};

const event_services = {
  insertEventIntoDb,
  getEventsFromDb,
  getSingleEventById,
  updateEventIntoDb,
  deleteEventFromDb,
};

export default event_services;
