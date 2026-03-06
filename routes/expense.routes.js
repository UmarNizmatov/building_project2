import { Router } from "express";
import {deleteExpenseById, 
  createExpense,
  getAllExpenses,
  getExpenseById,
  updateExpenseById,
} from "../controllers/expense.controller.js";
import {
  createExpenseCheck,
  updateExpenseCheck,
} from "../middlewares/expensedataCheck.middleware.js";

const expenseRouter = new Router();
expenseRouter.get("/", getAllExpenses);
expenseRouter.get("/:id", getExpenseById);
expenseRouter.post("/", createExpenseCheck, createExpense);
expenseRouter.put("/", updateExpenseCheck, updateExpenseById);
expenseRouter.delete("/:id", deleteExpenseById);
export default expenseRouter;
