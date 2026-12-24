import createOrderService, {
  getOrdersService,
  getOrderService,
  updateOrderService,
  deleteOrderService,
  getOrderById,
} from "../services/order.service.js";
import AppError from "../utils/AppError.js";

// Create orders
// export const createOrder = async (req, res) => {
//   const newOrder = await createOrderService(req.body);

//   return res.status(201).json({
//     success: true,
//     message: "New order created successfully",
//     data: newOrder,
//   });
// };

// // Get orders
// export const getOrders = async (req, res) => {
//   const orders = await getOrdersService();

//   return res.status(200).json({
//     success: true,
//     count: orders.length,
//     message: "Orders fetched successfully",
//     data: orders,
//   });
// };

// // get single order
// export const getSingleOrder = async (req, res) => {
//   const order = await getOrderService(req.params.id);

//   return res.status(200).json({
//     success: true,
//     message: `Order fetched successfully`,
//     data: order,
//   });
// };

// // update order
// export const updateOrder = async (req, res) => {
//   const order = await updateOrderService(req.params.id, req.body);
//   return res.status(200).json({
//     success: true,
//     message: `Order with id ${order.id} updated successfully`,
//     data: order,
//   });
// };

// // delete order
// export const deleteOrder = async (req, res) => {
//   const order = await deleteOrderService(req.params.id);

//   return res.status(200).json({
//     success: true,
//     message: `Order ${order.id} deleted successfully`,
//   });
// };

export const createOrderController = async (req, res) => {
  const { customerId, service, quantity } = req.body;

  const newOrder = await createOrder(customerId, service, quantity);

  res.status(201).json({
    success: true,
    message: "New order created successfully",
    data: newOrder,
  });
};

export const getOrdersController = async (req, res) => {
  const orders = await getOrders();

  res.status(200).json({
    success: true,
    count: orders.length,
    message: "Orders fetched successfully",
    data: orders,
  });
};

export const getOrderController = async (req, res) => {
  const { id } = req.params;

  const order = await getOrderById(id);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Order fetched successfully",
    data: order,
  });
};

export const updateOrderController = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const updatedOrder = await updateOrder(id, status);

  if(!updatedOrder) {
    throw new AppError("Order not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Order updated successfully",
    data: updatedOrder,
  });
};
