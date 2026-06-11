import "./env.js";

import express from "express";
import { connectToMongoDB } from "./src/DbConfigure/mongoDB.js";
import { userRouter } from "./src/features/user/user.routers.js";
import { ApplicationError, errorHandler } from "./src/errorHanding/error.handling.js";

const server = express();

server.use(express.json());


server.use("/api/user", userRouter);


server.use((req, res, next) => {
    next(new ApplicationError("Route is not found", 404))
})

server.use(errorHandler);

server.listen(process.env.PORT, () => {
    console.log(`server is listen at port ${process.env.PORT}`);
    connectToMongoDB();
})