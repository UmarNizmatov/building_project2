import { Router } from "express";
import { file_responses, upload } from "../utils/upload.js";

const fileRouter = new Router();
fileRouter.post("/upload", upload.single("file"), file_responses);
fileRouter.post("/multy/upload", upload.array("file", 2), file_responses);
export default fileRouter;
