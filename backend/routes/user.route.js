import express from "express";
import { signupfunction, loginfunction } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/signup", signupfunction);
router.post("/login", loginfunction);
export default router;