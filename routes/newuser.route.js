import { Router } from "express";
import { signUp ,signIn} from "../controllers/newuser.controller.js";
import { createUserCheck } from "../middlewares/userdata.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const newUserRouter = new Router();
newUserRouter.post("/signup",createUserCheck,signUp)
newUserRouter.post("/signin",signIn)
newUserRouter.get("/me",authMiddleware)
export default newUserRouter;
