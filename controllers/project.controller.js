import projectModel from "../models/project.model.js";
import respsonse from "../utils/response.js";

const getAllProjects = async (req, res, next) => {
  try {
    const project = await projectModel
      .find()
      .populate([
        { path: "manager" },
        { path: "workers" },
        { path: "expenses" },
      ]);
    return respsonse(res, 200, "Projects", project);
  } catch (error) {
    next(error);
  }
};
const getProjectById = async (req, res, next) => {
  try {
    const project = await projectModel
      .findById(req.params.id)
      .populate([
        { path: "manager" },
        { path: "workers" },
        { path: "expenses" },
      ]);

    if (!project) {
      return respsonse(res, 404, "Project not found", null);
    }
    return respsonse(res, 200, "Projects", project);
  } catch (error) {
    next(error);
  }
};
const createProject = async (req, res, next) => {
  try {
    if (req.body.workers && !Array.isArray(req.body.workers)) {
      req.body.workers = [req.body.workers];
    }
    const project = await projectModel.create(req.body);
    return respsonse(res, 201, "Project created", project);
  } catch (error) {
    next(error);
  }
};
const updateProject = async (req, res, next) => {
  try {
    const id = req.params.id;
    const body = req.body;
    const project = await projectModel.findByIdAndUpdate(id, body);
    if (!project) {
      return respsonse(res, 404, "Project not found", null);
    }
    return respsonse(res, 200, "Project updated", project);
  } catch (error) {
    next(error);
  }
};
const deleteProject = async (req, res, next) => {
  try {
    const id = req.params.id;
    const project = await projectModel.findByIdAndDelete(id);
    if (!project) {
      return respsonse(res, 404, "Project not found", null);
    }
    return respsonse(res, 200, "Project deleted", project);
  } catch (error) {
    next(error);
  }
};
export {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
