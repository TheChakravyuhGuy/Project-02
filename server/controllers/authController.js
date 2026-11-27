import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import { createToken } from '../utils/token.js';

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400); throw new Error('Name, email and password are required');
  }
  if (password.length < 8) {
    res.status(400); throw new Error('Password must be at least 8 characters');
  }
  const exists = await User.findOne({ email });
  if (exists) { res.status(409); throw new Error('Email is already registered'); }
  const user = await User.create({ name, email, password });
  res.status(201).json({ user: publicUser(user), token: createToken(user._id) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password || ''))) {
    res.status(401); throw new Error('Invalid email or password');
  }
  res.json({ user: publicUser(user), token: createToken(user._id) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user) });
});
