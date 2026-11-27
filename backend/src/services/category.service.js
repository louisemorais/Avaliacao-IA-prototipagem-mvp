import { products } from '../data/products.js';

export function listCategories() {
  return [...new Set(products.map((product) => product.category))];
}
