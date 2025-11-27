import express from 'express';
import { handleGetUser, handleChangePassword, getLoginHistory, handleUpdateProfile, handleUploadAvatar } from '../controllers/user.controller.js';
import { upload } from '../middleware/multer.js';

const userRouter = express.Router();

userRouter.get('/', handleGetUser);
userRouter.patch("/", handleChangePassword);
userRouter.put("/profile", handleUpdateProfile);
userRouter.post("/avatar", upload.single('avatar'), handleUploadAvatar);
userRouter.get("/logins", getLoginHistory);

export default userRouter;