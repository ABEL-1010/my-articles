import express from "express"
import { checkAuth, login, signup, updateUser } from "../controllers/userController.js";
import { protectRoute } from "../middleWare/auth.js";

const userRouter = express.Router();

userRouter.post("/signup", signup)
userRouter.post("/login", login)
userRouter.put("/updateUser",protectRoute, updateUser)
userRouter.get("/check", protectRoute, checkAuth);

export default userRouter;