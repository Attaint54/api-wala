const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory database
let products = [
  {
    id: '1',
    name: 'Sample Product',
    price: 99.99,
    image: 'https://via.placeholder.com/150',
    description: 'This is a sample product description.'
  }
];

// Routes

// GET /products - Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/:id - Get single product
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// POST /products - Create product
app.post('/products', (req, res) => {
  const { name, price, image, description } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  const newProduct = {
    id: Date.now().toString(),
    name,
    price: Number(price),
    image: image || 'https://via.placeholder.com/150',
    description: description || ''
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Update product
app.put('/products/:id', (req, res) => {
  const { name, price, image, description } = req.body;
  const productIndex = products.findIndex(p => p.id === req.params.id);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const updatedProduct = {
    ...products[productIndex],
    name: name !== undefined ? name : products[productIndex].name,
    price: price !== undefined ? Number(price) : products[productIndex].price,
    image: image !== undefined ? image : products[productIndex].image,
    description: description !== undefined ? description : products[productIndex].description
  };

  products[productIndex] = updatedProduct;
  res.json(updatedProduct);
});

// DELETE /products/:id - Delete product
app.delete('/products/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === req.params.id);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(productIndex, 1);
  res.json({ message: 'Product deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
