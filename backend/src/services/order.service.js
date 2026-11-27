import { randomUUID } from 'node:crypto';
import { orders } from '../data/orders.js';
import { products } from '../data/products.js';
import { centsToAmount } from '../utils/money.js';

export class OrderValidationError extends Error {
  constructor(message, errors = []) {
    super(message);
    this.name = 'OrderValidationError';
    this.statusCode = 400;
    this.errors = errors;
  }
}

export function createOrder(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new OrderValidationError('O corpo da requisição deve ser um objeto.');
  }

  if (!Array.isArray(payload.items)) {
    throw new OrderValidationError('O campo items deve ser uma lista.');
  }

  if (payload.items.length === 0) {
    throw new OrderValidationError('O pedido não pode estar vazio.');
  }

  const errors = [];
  const items = payload.items.map((item, index) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`O item ${index + 1} deve ser um objeto.`);
      return null;
    }

    if (!Number.isInteger(item.productId) || item.productId <= 0) {
      errors.push(`O productId do item ${index + 1} deve ser um número inteiro positivo.`);
      return null;
    }

    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      errors.push(`A quantidade do item ${index + 1} deve ser um número inteiro positivo.`);
      return null;
    }

    if (item.notes !== undefined && typeof item.notes !== 'string') {
      errors.push(`As observações do item ${index + 1} devem ser texto.`);
      return null;
    }

    const product = products.find((catalogProduct) => catalogProduct.id === item.productId);
    if (!product) {
      errors.push(`O produto ${item.productId} do item ${index + 1} não existe.`);
      return null;
    }

    return {
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPrice: centsToAmount(product.priceCents),
      subtotal: centsToAmount(product.priceCents * item.quantity),
      ...(item.notes !== undefined ? { notes: item.notes } : {}),
      subtotalCents: product.priceCents * item.quantity
    };
  });

  if (errors.length > 0) {
    throw new OrderValidationError('O pedido contém dados inválidos.', errors);
  }

  const totalCents = items.reduce((total, item) => total + item.subtotalCents, 0);
  const order = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    items: items.map(({ subtotalCents, ...item }) => item),
    total: centsToAmount(totalCents)
  };

  orders.set(order.id, order);
  return order;
}

export function findOrderById(id) {
  return orders.get(id) ?? null;
}
