
require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    name: 'Nike React Element 55 (Black/Red Accents)',
    brand: 'Nike',
    category: 'Sneakers',
    price: 4200,
    oldPrice: 6900,
    image: '/images/nike-react-element-55.webp',
    description: 'A black Nike React Element 55 with red accents and React cushioning for comfort and style.',
    stock: 48,
    isFeatured: true
  },
  {
    name: 'Adidas Mauve Knit Performance Running Shoes',
    brand: 'Adidas',
    category: 'Running Shoes',
    price: 3000,
    oldPrice: 3400,
    image: '/images/adidas-mauve-knit.webp',
    description: 'Breathable mauve knit upper, black three stripes and cushioned white midsole.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Adidas Lime Classic Stride Sneakers',
    brand: 'Adidas',
    category: 'Sneakers',
    price: 1500,
    image: '/images/adidas-lime-stride.webp',
    description: 'Lime yellow upper with red and navy stripe accents and a cushioned sole.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Nike React Element 55 Black & Red Running Shoes',
    brand: 'Nike',
    category: 'Running Shoes',
    price: 4000,
    image: '/images/nike-react-black-red.webp',
    description: 'Black textile upper with red swoosh and lightweight React cushioning.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Adidas Copa Indoor (Green/White)',
    brand: 'Adidas',
    category: 'Indoor Shoes',
    price: 20000,
    image: '/images/adidas-copa-indoor.webp',
    description: 'Green Adidas Copa indoor shoe with white stripes and a flat textured sole.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Adidas Running Knit (Mauve/Black)',
    brand: 'Adidas',
    category: 'Running Shoes',
    price: 2800,
    oldPrice: 3400,
    image: '/images/adidas-running-knit.webp',
    description: 'Mauve knitted upper with black three-stripe design and cushioned midsole.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Adidas Mesh Runner (Maroon/White)',
    brand: 'Adidas',
    category: 'Running Shoes',
    price: 2000,
    oldPrice: 2299,
    image: '/images/adidas-mesh-maroon-white.webp',
    description: 'Breathable maroon mesh upper with cushioned heel and white midsole.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Nike React Element 55 (Black/Red)',
    brand: 'Nike',
    category: 'Sneakers',
    price: 3500,
    oldPrice: 3999,
    image: '/images/nike-react-black-red-2.webp',
    description: 'Black Nike React Element 55 with red swoosh and React cushioning.',
    stock: 10,
    isFeatured: true
  },
  {
    name: 'Adidas Mesh Runner (Maroon/Dark Pink)',
    brand: 'Adidas',
    category: 'Running Shoes',
    price: 2499,
    oldPrice: 2999,
    image: '/images/adidas-mesh-maroon-pink.webp',
    description: 'Maroon mesh runner with breathable upper and cushioned midsole.',
    stock: 10,
    isFeatured: true
  }
];

const addProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const product of products) {
      await Product.findOneAndUpdate(
        { name: product.name },
        { $set: product },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log('9 STEPORA products added/updated successfully!');

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

addProducts();
