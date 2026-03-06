import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import AdminCheck from "../middlewares/adminCheck.middleware.js";
import getData from "../controllers/admin.controller.js";

const adminDashboard = new Router();
adminDashboard.get("/dashboard", authMiddleware, AdminCheck, getData);
export default adminDashboard;
