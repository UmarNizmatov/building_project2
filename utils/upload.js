import multer from "multer";
import respsonse from "./response.js";
import path from "path";
import { v4 as uuidv4 } from "uuid";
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
const file_responses = (req, res, next) => {
  try {
    respsonse(res, 200, "Successfully uploaded");
  } catch (error) {
    next(error);
  }
};
export { upload, file_responses };
