import {
  createCustomer,
  getCustomerById,
  getCustomers,
  updateCustomer,
} from "../services/customer.service.js";
import AppError from "../utils/AppError.js";

const createCustomerController = async (req, res) => {
  const { fullName, phone } = req.body;

  const customer = await createCustomer(fullName, phone);

  res.status(201).json({
    success: true,
    message: "Customer created successfully",
    data: customer,
  });
};

const getCustomersController = async (req, res) => {
  const customers = await getCustomers();

  res.status(200).json({
    success: true,
    message: "Customers fetched successfully",
    data: customers,
  });
};

const getCustomerController = async (req, res) => {
  const { id } = req.params;

  const customer = await getCustomerById(id);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Customer fetched successfully",
    data: customer,
  });
};

const updateCustomerController = async (req, res) => {
  const { id } = req.params;
  const { phone } = req.body;

  const customer = await updateCustomer(id, phone);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Customer updated successfully",
    data: customer,
  });
};

export {
  createCustomerController,
  getCustomersController,
  getCustomerController,
  updateCustomerController,
};
