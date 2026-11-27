import { listCategories } from '../services/category.service.js';

export function getCategories(_req, res) {
  res.status(200).json({
    success: true,
    data: listCategories()
  });
}
