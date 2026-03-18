import {Router} from "express";
import * as blogController from "../controller/blogController.js";

const blogRouter = Router();

blogRouter.post("/create", blogController.createBlog);

export default blogRouter;
