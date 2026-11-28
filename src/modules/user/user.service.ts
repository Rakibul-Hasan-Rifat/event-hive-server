import bcrypt from "bcrypt";
import pool from "../../config/db";
import { IUser } from "./user.interface";
import envVars from "../../config/env-vars";

const insertUserIntoDb = async (
  payload: Pick<IUser, "name" | "email" | "password" | "role">
) => {

  const {name, email, password, role} = payload

  console.log("payload", payload)

  const hashedPassword = await bcrypt.hash(password, parseInt(envVars.BCRYPT_SALT));

  if (!["attendee", "organizer"].includes(role)) throw new Error("Invalid role. Role must be either 'attendee' or 'organizer'.");

  console.log(hashedPassword)

  const response = await pool.query(`
      INSERT INTO users 
          (name, email, password, role)
        VALUES
          ($1,   $2,   $3,  COALESCE($4, 'attendee'))
        RETURNING id, name, email, role, created_at, updated_at
    `, [name, email, hashedPassword, role])

  return response.rows[0]
};

const getUsers = async () => {
  const response = await pool.query(`
      SELECT * FROM users
    `)

    return response.rows
}

const user_services = { getUsers, insertUserIntoDb };

export default user_services;
