import expenseModel from "../models/expense.model.js";
import MyError from "../utils/Myerror.js";
import respsonse from "../utils/response.js";

const getAllExpenses = async (req, res, next) => {
  try {
    const expenses = await expenseModel.find();
    return respsonse(res, 200, "All expenses", expenses);
  } catch (error) {
    next(error);
  }
};

const getExpenseById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const expense = await expenseModel
      .findById(id)
      .populate({ path: "project" });
    if (!expense) throw new MyError("Not found", 404);
    return respsonse(res, 200, "Expense", expense);
  } catch (error) {
    next(error);
  }
};
const createExpense = async (req, res, next) => {
  try {
    const newExpense = await expenseModel.create(req.body);
    return respsonse(res, 201, "New expense created ", newExpense);
  } catch (error) {
    next(error);
  }
};

const updateExpenseById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const expense = await expenseModel.findByIdAndUpdate(id);
    if (!expense) throw new MyError("Not found", 404);
    return respsonse(res, 200, "Expense updated", expense);
  } catch (error) {
    next(error);
  }
};
const deleteExpenseById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const expense = await expenseModel.findByIdAndDelete(id);
    if (!expense) throw new MyError("Not found", 404);
    return respsonse(res, 200, "Expense deleted", expense);
  } catch (error) {
    next(error);
  }
};
export {deleteExpenseById,createExpense,getAllExpenses,getExpenseById,updateExpenseById}