import { Router } from "express";   
import userRouter from "./route.js";
import blogRouter from "./blogRouter.js";

const indexRouter = Router();

indexRouter.use("/user", userRouter);
indexRouter.use("/blog", blogRouter);


export default indexRouter;