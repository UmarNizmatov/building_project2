import Joi from "joi";
import MyError from "../utils/Myerror.js";

const createProjectSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  location: Joi.string().min(2).max(100).required(),

  manager: Joi.string().required(),

  workers: Joi.array().items(Joi.string().length(24)).optional(),

  startDate: Joi.date().required(),

  endDate: Joi.date().min(Joi.ref("startDate")).required(),

  status: Joi.string().valid("planning", "active", "completed").required(),
});
const updateProjectSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),

  location: Joi.string().min(2).max(100).optional(),

  manager: Joi.string().optional(),

  workers: Joi.array().items(Joi.string().length(24)).optional(),

  startDate: Joi.date().optional(),

  endDate: Joi.date().min(Joi.ref("startDate")).optional(),

  status: Joi.string().valid("planning", "active", "completed").optional(),
});
const projectCheck = (req, res, next) => {
  try {
    const { error } = createProjectSchema.validate(req.body);
    if (error)
      throw new MyError(`Project validation error:${error.details[0].message}`, 400);
  } catch (error) {
    next(error);
  }
  next();
};
const updateProjectCheck = (req, res, next) => {
  try {
    const { error } = updateProjectSchema.validate(req.body);
    if (error)
      throw new MyError(`Project validation error:${error.details[0].message}`, 400);
  } catch (error) {
    next(error);
  }
  next();
};
export { projectCheck, updateProjectCheck };
