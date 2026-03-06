import userModele from "../models/user.modele.js";
import MyError from "../utils/Myerror.js";

const AdminCheck = async (req, res, next) => {
  try {
    const { id } = req.user;
    const admin = await userModele.findById(id);
    if (!admin.role === "admin") throw new MyError(403, "Not allowed");
    next();
  } catch (error) {
    next(error);
  }
};
export default AdminCheck;
