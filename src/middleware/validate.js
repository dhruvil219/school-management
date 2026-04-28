// src/middleware/validate.js
const { validationResult } = require("express-validator");

/**
 * Runs express-validator checks and returns a 422 if any field fails.
 * Place AFTER your validation chain in the route definition.
 */
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
}

module.exports = { validate };
