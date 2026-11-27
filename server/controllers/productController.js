import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';

export const listProducts = asyncHandler(async (req, res) => {
  const { search = '', category = '' } = req.query;
  const filter = { isActive: true };
  if (search) filter.name = { $regex: search, $options: 'i' };
  if (category) filter.category = category;
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json({ products });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, isActive: true });
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, category, image, price, stock } = req.body;
  const product = await Product.create({ name, description, category, image, price, stock });
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const allowed = ['name', 'description', 'category', 'image', 'price', 'stock', 'isActive'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!product) { res.status(404); throw new Error('Product not found'); }
  res.json({ message: 'Product archived successfully' });
});
