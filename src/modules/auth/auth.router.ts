import { Router } from "express";
import user_controllers from "./auth.controller";

const userRouter = Router()

userRouter.post("/signup", user_controllers.createUser)
userRouter.post("/login", user_controllers.loginUser)
userRouter.get("/users", user_controllers.getAllUsers)

export default userRouter;