import userModele from "../models/user.modele.js";
import respsonse from "../utils/response.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const signUp = async (req, res,next) => {
  try {
    const { username, email, password, role, avatar } = req.body;
    const existingUser = await userModele.findOne({ email });
    if (existingUser) throw new Error("user already exist ", 404);
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModele.create({
      username,
      email,
      password: hashedPassword,
      role,
      avatar,
    });
    const token = jwt.sign(
      {
        id: user._id,
      },
      "secretKey",
      { expiresIn: "1h" },
    );
    respsonse(res, 200, "user created", token);
  } catch (error) {
    next(error);
  }
};
const signIn = async (req, res,next) => {
  try {
    const { email, password } = req.body;
    const user = await userModele.findOne({ email });
    if (!user) throw new Error("Not found ", 404);
    const isSame = await bcrypt.compare(password, password);
    if (!isSame) throw new Error("password  is not match ", 404);
    const token = jwt.sign(
      {
        id: user._id,
      },
      "secretKey",
      { expiresIn: "1d" },
    );
    respsonse(res, 200, "login successfully", token);

  } catch (error) {
    next(error);
  }
};
const getMe = async (req, res,next) => {
    try {
        const { id } = req.user;
        const user = await userModele.findById(id).select("-password");
        respsonse(res, 200, "user found", user);
    } catch (error) {
        next(error);
    }
}
export { signUp, signIn };
