import { Router } from "express";
import user_controllers from "./auth.controller";
import auth from "../../middlewares/auth.middleware";

const userRouter = Router()

userRouter.post("/signup", user_controllers.createUser)
userRouter.post("/login", user_controllers.loginUser)
userRouter.get("/users", auth("organizer"), user_controllers.getAllUsers)

export default userRouter;