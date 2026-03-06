import userModele from "../models/user.modele.js";
import respsonse from "../utils/response.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import fs from "fs/promises";
import MyError from "../utils/Myerror.js";

const signUp = async (req, res, next) => {
  try {
    const { username, email, password, role, avatar } = req.body;
    const existingUser = await userModele
      .findOne({ email })
      .select("+password");
    if (existingUser) throw new MyError("user already exist ", 404);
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
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );
    respsonse(res, 200, "user created", token);
  } catch (error) {
    next(error);
  }
};
const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await userModele.findOne({ email }).select("+password");
    if (!user) throw new MyError("Not found ", 404);
    const isSame = await bcrypt.compare(password, user.password);
    if (!isSame) throw new MyError("password  is not match ", 404);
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
const getMe = async (req, res, next) => {
  try {
    const { id } = req.user;
    const user = await userModele.findById(id).select("-password");
    respsonse(res, 200, "user found", user);
  } catch (error) {
    next(error);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const { id } = req.user;

    const user = await userModele.findById(id);
    if (!user) throw new MyError("User not found", 404);

    const { username, email } = req.body;

    if (req.file) {
      if (
        req.file.mimetype !== "image/png" &&
        req.file.mimetype !== "image/jpeg"
      ) {
        throw new MyError("Only jpg or png allowed", 400);
      }

      if (user.avatar) {
        try {
          await fs.unlink(user.avatar);
        } catch (err) {}
      }

      user.avatar = req.file.path;
    }

    if (username) user.username = username;
    if (email) user.email = email;

    await user.save();

    const userObj = user.toObject();
    delete userObj.password;

    respsonse(res, 200, "user updated", userObj);
  } catch (error) {
    next(error);
  }
};
export { signUp, signIn, getMe, updateMe };
