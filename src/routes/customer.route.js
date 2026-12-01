import { Router } from "express";
import {
  getCustomersController,
  getCustomerController,
  createCustomerController,
  updateCustomerController,
} from "../controllers/customer.controller.js";
import asyncHandler from "../utils/asyncHandler.js";

const customerRoute = Router();

customerRoute
  .route("/")
  .post(asyncHandler(createCustomerController))
  .get(asyncHandler(getCustomersController));

customerRoute
  .route("/:id")
  .get(asyncHandler(getCustomerController))
  .patch(asyncHandler(updateCustomerController));

export default customerRoute;
