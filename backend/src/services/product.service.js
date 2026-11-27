import { products } from '../data/products.js';
import { centsToAmount } from '../utils/money.js';

function presentProduct(product) {
  const { priceCents, ...details } = product;
  return { ...details, price: centsToAmount(priceCents) };
}

export function listProducts(category) {
  const matchingProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  return matchingProducts.map(presentProduct);
}

export function findProductById(id) {
  const product = products.find((item) => item.id === Number(id));
  return product ? presentProduct(product) : null;
}
