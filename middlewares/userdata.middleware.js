import Joi from "joi";
import MyError from "../utils/Myerror.js";
const createUserSchema = Joi.object({
  username: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  role: Joi.string().valid("admin", "manager", "worker").optional(),
  avatart: Joi.string().optional(),
  createdAt: Joi.date().optional(),
});
const createUserCheck = (req, res, next) => {
    try {
        const { error } = createUserSchema.validate(req.body);
        if(error) throw new MyError(error.details[0].message, 400);
    } catch (error) {
        next(error)
    }
}
export { createUserCheck }
