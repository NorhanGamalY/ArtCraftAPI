const fs = require('fs');
const { get } = require('http');
const path = require('path');

const products = JSON.parse(
  fs.readFileSync(path.join(__dirname,'..', 'products.json'))
);

const getAll = () => {
  return products.products;
};

const create = (product) => {
  const productsArray = products.products;

  const newId =
    productsArray.length > 0
      ? productsArray[productsArray.length - 1].id + 1
      : 1;

  const newProduct = {
    id: newId,
    ...product
  };

  productsArray.push(newProduct);
  return newProduct;
};

const getById = (id) => {
  const productId = parseInt(id);
  return products.products.find(p => p.id === productId) || null;
};

const updateById = (id, updates) => {
  const productId = parseInt(id);
  const index = products.products.findIndex(p => p.id === productId);

  if (index === -1) return null;

  products.products[index] = {
    ...products.products[index],
    ...updates,
    id: productId
  };

  return products.products[index];
};


const deleteById = (id) => {
  const productId = parseInt(id);
  const index = products.products.findIndex(p => p.id === productId);

  if (index === -1) return null;

  return products.products.splice(index, 1)[0];
};

module.exports = {
  getAll,
  getById,  
  create,
  updateById,
  deleteById
};