import { Router } from "express";
import user_controllers from "./user.controller";

const userRouter = Router()

userRouter.post("/signup", user_controllers.createUser)
userRouter.post("/signup", user_controllers.createUser)
userRouter.get("/users", user_controllers.getAllUsers)

export default userRouter;