import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { IUser } from "../modules/auth/auth.interface";
import envVars from "../config/env-vars";
import pool from "../config/db";
import { Role } from "../types/types";

const auth = (...roles: (typeof Role)[keyof typeof Role][]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      //  req.headers.authorization
      const token = req.headers.authorization?.startsWith("Bearer")
        ? req.headers.authorization.split(" ")[1]
        : req.headers.authorization;

      if (!token) {
        return res.status(401).send({
          success: false,
          message: "Missing Token",
        });
      }

      const decoded = jwt.verify(token, envVars.ACCESS_TOKEN_SECRET, {
        maxAge: "1d",
      }) as JwtPayload;

      const user: IUser | undefined = (
        await pool.query(
          `
            SELECT id, name, email, role FROM users WHERE email = $1
        `,
          [decoded.email],
        )
      ).rows[0];

      if (!user) {
        return res.status(404).send({
          success: false,
          message: "No user is found with your given credentials.",
        });
      }

      if (!roles.includes(decoded.role)) {
        return res.status(403).send({
          success: false,
          message: "Non permissible task you're trying to perform.",
        });
      }

      req.user = decoded;

      next();
    } catch (error: any) {
      console.log(error);
      res.status(500).send({
        success: false,
        message: error.message || "Server Error: something went wrong.",
      });
    }
  };
};

export default auth;
