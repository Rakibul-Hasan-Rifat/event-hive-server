import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../../config/db";
import { IUser } from "./auth.interface";
import envVars from "../../config/env-vars";

const insertUserIntoDb = async (
  payload: Pick<IUser, "name" | "email" | "password" | "role">,
) => {
  const { name, email, password, role } = payload;

  const hashedPassword = await bcrypt.hash(
    password,
    parseInt(envVars.BCRYPT_SALT),
  );

  if (!["attendee", "organizer"].includes(role))
    throw new Error(
      "Invalid role. Role must be either 'attendee' or 'organizer'.",
    );

  console.log(hashedPassword);

  const response = await pool.query(
    `
      INSERT INTO users 
          (name, email, password, role)
        VALUES
          ($1,   $2,   $3,  COALESCE($4, 'attendee'))
        RETURNING id, name, email, role, created_at, updated_at
    `,
    [name, email, hashedPassword, role],
  );

  return response.rows[0];
};

const loginUser = async (payload: Pick<IUser, "email" | "password">) => {
  const { email, password } = payload;

  const doesUserExist = await pool.query(
    `
      SELECT id, name, email, role, password FROM users WHERE email = $1
    `,
    [email],
  );

  if (!doesUserExist.rowCount) {
    return { statusCode: 401, success: false, message: "Invalid credentials!" };
  }

  const user: IUser = doesUserExist.rows[0];

  const isPasswordMatched = await bcrypt.compare(password, user.password);

  if (!isPasswordMatched) {
    return { statusCode: 401, success: false, message: "Invalid credentials!" };
  }

  const { password: _, ...passwordLessUser } = user;

  const token = jwt.sign(passwordLessUser, envVars.ACCESS_TOKEN_SECRET);

  return { statusCode: 200, success: true, message: "Login successful", data: {token, user: { ...passwordLessUser }} };
};

const getUsers = async () => {
  const response = await pool.query(`
      SELECT * FROM users
    `);

  return response.rows;
};

const user_services = { getUsers, insertUserIntoDb, loginUser };

export default user_services;
