const express = require("express");
const authRouter = express.Router();
const { register, login, logOut } = require("../controllers/authControllers");

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logOut);

module.exports = authRouter;
