import { Router } from "express";
import { createProductValidator, unlistProductValidator, listProductValidator } from "../validators/product.validator.js";
import { authenticate, authenticateSeller } from "../middlewares/auth.middleware.js";
import { createProduct, listAllProducts, unlistProduct, listProduct, listAllProductsToSeller } from "../controller/product.controller.js";
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    files: 5, // Limit the number of files to 5
    fileSize: 5 * 1024 * 1024, // Limit the file size to 5MB
  },
});

const router = Router();

router.post(
  "/",
  // Check if the user is authenticated
  authenticate,
  // Check if the user is a seller
  authenticateSeller,
  // Required for reading the data if formdata is used
  upload.array("images"),
  // Parse the complex data types from the request body into json
  (req, res, next) => {
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    next();
  },
  createProductValidator,
  createProduct,
);

// List all products (only published products) to user
router.get("/", authenticate, listAllProducts);

// List all products (including unpublished products) to seller
router.get("/", authenticate, authenticateSeller, listAllProductsToSeller);

router.patch(
  "/unlist/:id",
  authenticate,
  authenticateSeller,
  unlistProductValidator,
  unlistProduct,
);

router.patch(
  "/unlist/:id",
  authenticate,
  authenticateSeller,
  listProductValidator,
  listProduct,
);

export default router;
