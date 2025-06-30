// backend/middleware/validate.js
const Joi = require("joi");
const httpStatus = require("../util/httpStatus");
const ApiError = require("../helper/apiError");

const ValidationSource = {
  BODY: "body",
  QUERY: "query",
  PARAM: "params",
  HEADER: "headers",
};

const validate = (schema, source = ValidationSource.BODY) => {
  return (req, res, next) => {
    try {
      const { error } = schema.validate(req[source]);
      if (!error) return next();
      const { details } = error;
      const message = details.map(i => i.message.replace(/['"]+/g, "")).join(",");
      next(new ApiError(httpStatus.badRequest, message));
    } catch (e) {
      next(e);
    }
  };
};

const updateUserProfileValidation = Joi.object({
  name: Joi.string().min(2).max(50).optional(),
  email: Joi.string().email().optional(),
  username: Joi.string().alphanum().min(3).max(30).optional(),
  bio: Joi.string().max(300).optional(),
  // Add other fields as needed
});

module.exports = {
  validate,
  ValidationSource,
  updateUserProfileValidation,
};