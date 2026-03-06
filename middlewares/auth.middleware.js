import jwt from "jsonwebtoken";
import respsonse from "../utils/response.js";
import MyError from "../utils/Myerror.js";
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) throw new MyError(401, "Not Authenticated");
    const decoded = jwt.verify(token, "secretKey");
    req.user = decoded;
  } catch (error) {
    next(error);
  }
};
export default authMiddleware;
