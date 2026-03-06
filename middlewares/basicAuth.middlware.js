import userModele from "../models/user.modele.js";
import MyError from "../utils/Myerror.js";

const basicAuthCheck = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new MyError("Missing authorization header", 401);
    }

    const [type, base64] = authHeader.split(" ");

    if (type !== "Basic") {
      throw new MyError("Invalid authorization header", 401);
    }

    const decoded = Buffer.from(base64, "base64").toString("utf-8");
    const [username, password] = decoded.split(":");

    const user = await userModele
      .findOne({ username, password, role: "admin" })
      .lean();

    if (!user) {
      throw new MyError(
        "Invalid username or password or you are not admin",
        401,
      );
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default basicAuthCheck;
