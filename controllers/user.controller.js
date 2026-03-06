import userModele from "../models/user.modele.js";
import MyError from "../utils/Myerror.js";
import respsonse from "../utils/response.js";

const getUsers = async (req, res, next) => {
  try {
    const users = await userModele.find();
    return respsonse(res, 200, "all users", users);
  } catch (error) {
    next(error);
  }
};
const createUser = async (req, res, next) => {
  try {
    const user = await userModele.create(req.body);
    return respsonse(res, 201, "user created", user);
  } catch (error) {
    next(error);
  }
};
const loginUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      throw new MyError(res, 401, "No auth header", false);

    const [type, base64] = authHeader.split(" ");

    if (type !== "Basic") {
      return respsonse(res, 401, "Invalid auth type", false);
    }

    const decoded = Buffer.from(base64, "base64").toString("utf-8");
    const [username, password] = decoded.split(":");

    const user = await userModele.findOne({ username }).lean();

    if (!user || user.password !== password) {
      return respsonse(res, 401, "Invalid username or password", false);
    }
    delete user.password;
    return respsonse(res, 200, "Login successful", user);
  } catch (error) {
    next(error);
  }
};

export { getUsers, createUser, loginUser };
