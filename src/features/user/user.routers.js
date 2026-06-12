import express from "express";
import UserController from "./user.controller.js";

export const userRouter = express.Router();

const userController = new UserController();


userRouter.post('/create', userController.signIn);
userRouter.get('/login', userController.logIn);