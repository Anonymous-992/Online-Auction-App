import express from "express";
import { handleUserSignup, handleUserLogin, handleUserLogout } from "../controllers/userAuth.controller.js";
import { upload } from '../middleware/multer.js';

const userAuthRouter = express.Router();

userAuthRouter.post("/login", handleUserLogin);
userAuthRouter.post("/signup", upload.single('avatar'), handleUserSignup);
userAuthRouter.post("/logout", handleUserLogout);

export default userAuthRouter;