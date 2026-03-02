import express from "express";
import { loginUser, registerUser } from "../controller/userController.js";


const router = express.Router();
// http://localhost:3000/create/register
router.post("/register", registerUser);

// http://localhost:3000/create/login/69a11bf7f38452a9297c392c
router.post("/login/:id", loginUser);

export default router;