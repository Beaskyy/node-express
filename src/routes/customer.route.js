import { Router } from "express";
import {
  getCustomersController,
  getCustomerController,
  createCustomerController,
  updateCustomerController,
} from "../controllers/customer.controller.js";
import asyncHandler from "../utils/asyncHandler.js";
import validate from "../middleware/validate.js";
import {
  createCustomerSchema,
  paramsSchema,
  updateCustomerSchema,
} from "../validators/customer.validator.js";

const customerRoute = Router();

customerRoute
  .route("/")
  .post(
    validate(createCustomerSchema, "body"),
    asyncHandler(createCustomerController),
  )
  .get(asyncHandler(getCustomersController));

customerRoute
  .route("/:id")
  .get(validate(paramsSchema, "params"), asyncHandler(getCustomerController))
  .patch(
    validate(paramsSchema, "params"),
    validate(updateCustomerSchema, "body"),
    asyncHandler(updateCustomerController),
  );

export default customerRoute;
