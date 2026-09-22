import { Router } from "express";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";
import { login, register, refresh, getMe } from "../controller/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerValidator, register);

router.post("/login", loginValidator, login);

router.post("/refresh", refresh);

router.get("/me", authenticate, getMe);

export default router;
