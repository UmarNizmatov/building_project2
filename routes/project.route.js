import { Router } from "express";
import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  updateProject,
} from "../controllers/project.controller.js";
import {
  projectCheck,
  updateProjectCheck,
} from "../middlewares/projectdatacheck.middleware.js";

const projectRouter = new Router();
projectRouter.get("/", getAllProjects);
projectRouter.get("/:id", getProjectById);
projectRouter.post("/", projectCheck, createProject);
projectRouter.put("/:id", updateProjectCheck, updateProject);
projectRouter.delete("/:id", deleteProject);
export default projectRouter;
