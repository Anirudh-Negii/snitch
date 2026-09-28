import { body, validationResult } from "express-validator"

export const createProductValidator = [
  body("title")
    .exists().withMessage("Title is required").bail()
    .isString().withMessage("Title must be a String").bail()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage("Title must be between 2 and 50 characters").bail()
    .isAlpha("en-US", { ignore: " " }).withMessage("Title must contain only english letters"),
  body("description")
    .exists().withMessage("Description is required").bail()
    .isString().withMessage("Description must be a String").bail()
    .trim()
    .isLength({ min: 20, max: 500 }).withMessage("Description must be between 20 and 500 characters").bail(),
  body("price.amount")
    .exists().withMessage("Price amount is required").bail()
    .isFloat({ min: 0 }).withMessage("Price must be a floating number and greater than 0").bail(),
  body("price.currency")
    .exists().withMessage("Currency is required").bail()
    .isString().withMessage("Currency must be a String").bail()
    .isIn(["USD", "INR"]).withMessage("Currency must be either USD or INR").bail(),
  body("sizes")
    .exists().withMessage("Sizes are required").bail()
    .isArray({ min: 1 }).withMessage("Sizes must be an array with at least one size").bail(),
  body("sizes.*.size")
    .exists().withMessage("Size must be present in every entry in sizes array").bail()
    .trim()
    .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("Sizes must be one of the following: XS, S, M, L, XL, XXL").bail(),
  body("sizes.*.stock")
    .exists().withMessage("Stock must be present in every entry in sizes array").bail()
    .isInt({ min: 0 }).withMessage("Stock must be a non-negative integer").bail(),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid Request",
        errors: errors.array()
      });
    }
    next();
  }
];

export const unlistProductValidator = [
  param("id")
    .exists().withMessage("product id is required in req params").bail()
    .isMongoId().withMessage("product is must be a valid mongo object id"),

  (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "invalid Data",
        errors: errors.array()
      })
    }
    next();
  }
]


export const listProductValidator = [
  param("id")
    .exists().withMessage("product id is required in req params").bail()
    .isMongoId().withMessage("product is must be a valid mongo object id"),

  (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "invalid Data",
        errors: errors.array()
      })
    }
    next();
  }
]