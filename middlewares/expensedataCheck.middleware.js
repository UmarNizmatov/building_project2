import Joi from "joi";
import MyError from "../utils/Myerror.js";

const createExpenseSchema = Joi.object({
  project: Joi.string().length(24).required(),

  title: Joi.string().min(2).max(100).required(),

  amount: Joi.number().positive().required(),

  date: Joi.date().required(),

  category: Joi.string()
    .valid("materials", "labor", "equipment", "other")
    .required(),
});
const updateExpenseSchema = Joi.object({
  project: Joi.string().length(24).optional(),

  title: Joi.string().min(2).max(100).optional(),

  amount: Joi.number().positive().optional(),

  date: Joi.date().optional(),

  category: Joi.string()
    .valid("materials", "labor", "equipment", "other")
    .optional(),
});
const createExpenseCheck = (req, res, next) => {
  try {
    const { error } = createExpenseSchema.validate(req.body);
    if (error)
      throw new MyError(
        `Expense validation error:${error.details[0].message}`,
        400,
      );
  } catch (error) {
    next(error);
  }
  next();
};
const updateExpenseCheck = (req, res, next) => {
  try {
    const { error } = updateExpenseSchema.validate(req.body);
    if (error)
      throw new MyError(
        `Expense validation error:${error.details[0].message}`,
        400,
      );
  } catch (error) {
    next(error);
  }
  next();
};
export { createExpenseCheck, updateExpenseCheck };
