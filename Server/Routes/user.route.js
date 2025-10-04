const express = require("express");
const { register, login, refresh, logout } = require("../Controller/user.controller");
const { createTutorProfile, upload } = require("../Controller/tutor.controller");
const authMiddleware = require("../Middleware/auth");

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/refresh", refresh);
userRouter.post("/logout", logout);
userRouter.post("/tutor",  authMiddleware, upload.fields([
    {name: 'photo', maxCount: 1},
    {name: 'video', maxCount: 1},
    {name: "cert_images", maxCount: 2}
]), createTutorProfile)

module.exports = userRouter