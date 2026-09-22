import { Router } from "express";
import { createProductValidator } from "../validators/product.validator.js";

const router = Router();

router.post("/products", createProductValidator)

export default router;
