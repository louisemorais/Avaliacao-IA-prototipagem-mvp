import { createOrder, findOrderById } from '../services/order.service.js';

export function postOrder(req, res, next) {
  try {
    const order = createOrder(req.body);
    return res.status(201).json({ success: true, data: order });
  } catch (error) {
    return next(error);
  }
}

export function getOrderById(req, res, next) {
  const order = findOrderById(req.params.id);
  if (!order) {
    const error = new Error('Pedido não encontrado.');
    error.statusCode = 404;
    return next(error);
  }

  return res.status(200).json({ success: true, data: order });
}
