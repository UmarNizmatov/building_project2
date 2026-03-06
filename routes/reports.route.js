import { Router } from "express";
import { getAllCategorisExspenses, getExpensesGroupByProject } from "../controllers/report.controller.js";
const repotrRouter = new Router();
repotrRouter.get("/project-expenses",getExpensesGroupByProject)
repotrRouter.get("/category-expenses",getAllCategorisExspenses)
export default repotrRouter;
