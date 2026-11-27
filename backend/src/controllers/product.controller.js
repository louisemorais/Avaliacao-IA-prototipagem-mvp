import { findProductById, listProducts } from '../services/product.service.js';

export function getProducts(req, res) {
  res.status(200).json({
    success: true,
    data: listProducts(req.query.category)
  });
}

export function getProductById(req, res, next) {
  const product = findProductById(req.params.id);
  if (!product) {
    const error = new Error('Produto não encontrado.');
    error.statusCode = 404;
    return next(error);
  }

  return res.status(200).json({ success: true, data: product });
}
