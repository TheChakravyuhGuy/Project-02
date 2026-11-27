import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler';

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Authentication required');
  }
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    const user = await User.findById(payload.id);
    if (!user) {
      res.status(401);
      throw new Error('User no longer exists');
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    throw new Error('Invalid or expired token');
  }
});

export function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    res.status(403);
    return next(new Error('Administrator access required'));
  }
  next();
}
