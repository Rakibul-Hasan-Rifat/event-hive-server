import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../modules/auth/auth.interface";

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload
        }
    }
}