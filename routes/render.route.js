import { Router } from "express";
import my_render from "../controllers/render.controller.js";

const renderRouter = new Router();
renderRouter.get("/", my_render)
export default renderRouter;