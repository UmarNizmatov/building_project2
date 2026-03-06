import bodyParser from "body-parser";
import express from "express";
import errorHandler from "./middlewares/erroHandler.middleware.js";
import userRouter from "./routes/user.route.js";
import projectRouter from "./routes/project.route.js";
import expenseRouter from "./routes/expense.routes.js";
import repotrRouter from "./routes/reports.route.js";
import multer from "multer";
import MyError from "./utils/Myerror.js";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import newUserRouter from "./routes/newuser.route.js";
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("./views"));
app.set("views", "./views");
app.set("view engine", "ejs");
app.use("/api/v1/users", userRouter);
app.use("/api/auth",newUserRouter );
app.use("/api/v1/projects", projectRouter);
app.use("/api/v1/expenses", expenseRouter);
app.use("/api/v1/reports", repotrRouter);

let storage = multer.diskStorage({
  destination: "./uploads",
  filename: function (req, file, cb) {
    console.log(file.size);
    if (file.mimetype.startsWith("image/")) {
      cb(
        null,
        String(uuidv4()) +
          "_" +
          String(Date.now()) +
          path.extname(file.originalname),
      );
    } else {
      cb(new MyError("File rams bo'lishi shart", 400));
    }
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 },
});
app.post("/api/v1/upload", upload.single("file"), (req, res, next) => {

  res.json({
    status: "Succes",
    message: "Uploaded",
  });
});
app.post("/api/v1/multi/upload", upload.array("file", 2), (req, res, next) => {
  console.log(req.files);
  res.json({
    status: "Succes",
    message: "Uploaded",
  });
});
app.use("/:name", (req, res) => {
  res.render(req.params.name);
});
app.use(errorHandler);
export default app;
