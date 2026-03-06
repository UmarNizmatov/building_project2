import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import AdminCheck from "../middlewares/adminCheck.middleware.js";

const adminDashboard = new Router();
adminDashboard.get("/dashboard", authMiddleware, AdminCheck, getda);
export default adminDashboard;
