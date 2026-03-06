import { Router } from "express";
import basicAuthCheck from "../middlewares/basicAuth.middlware.js";
import {
  createUser,
  getUsers,
  loginUser,
} from "../controllers/user.controller.js";

const userRouter = new Router();
userRouter.get("/", basicAuthCheck, getUsers);
userRouter.post("/", basicAuthCheck, createUser);
userRouter.post("/login", loginUser);
export default userRouter;
