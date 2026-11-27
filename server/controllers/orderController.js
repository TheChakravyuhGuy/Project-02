import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    res.status(400); throw new Error('Your cart is empty');
  }
  const requiredAddress = ['fullName', 'phone', 'address', 'city', 'postalCode'];
  if (!shippingAddress || requiredAddress.some((key) => !shippingAddress[key])) {
    res.status(400); throw new Error('Complete shipping address is required');
  }

  const session = await mongoose.startSession();
  let order;
  try {
    await session.withTransaction(async () => {
      const orderItems = [];
      let totalAmount = 0;
      for (const item of items) {
        const quantity = Number(item.quantity);
        if (!Number.isInteger(quantity) || quantity < 1) {
          throw new Error('Invalid item quantity');
        }
        const product = await Product.findOneAndUpdate(
          { _id: item.productId, isActive: true, stock: { $gte: quantity } },
          { $inc: { stock: -quantity } },
          { new: true, session }
        );
        if (!product) throw new Error('A product is unavailable or has insufficient stock');
        orderItems.push({ product: product._id, name: product.name, quantity, price: product.price });
        totalAmount += product.price * quantity;
      }
      const created = await Order.create([{
        user: req.user._id, items: orderItems, shippingAddress, totalAmount, paymentMethod: 'COD'
      }], { session });
      order = created[0];
    });
  } finally {
    await session.endSession();
  }
  res.status(201).json({ order });
});

export const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});

export const allOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const allowed = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  if (!allowed.includes(req.body.status)) {
    res.status(400); throw new Error('Invalid order status');
  }
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  if (!order) { res.status(404); throw new Error('Order not found'); }
  res.json({ order });
});
