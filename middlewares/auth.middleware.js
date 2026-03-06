import jwt from "jsonwebtoken";
import respsonse from "../utils/response";
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) respsonse(res, 401, "Unauthorized");
    const decoded = jwt.verify(token, "secretKey");
    req.user = decoded;
  } catch (error) {
    next(error);
  }
};
export default authMiddleware;
