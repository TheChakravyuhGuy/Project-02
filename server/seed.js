import 'dotenv/config';
import connectDB from './config/db.js';
import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js';

await connectDB();
let admin = await User.findOne({ email: 'admin@shopsphere.local' });
if (!admin) admin = new User({ name: 'ShopSphere Admin', email: 'admin@shopsphere.local', password: 'Admin123!', role: 'admin' });
else { admin.name = 'ShopSphere Admin'; admin.password = 'Admin123!'; admin.role = 'admin'; }
await admin.save();

const count = await Product.countDocuments();
if (!count) {
  await Product.insertMany([
    { name: 'Wireless Headphones', description: 'Comfortable over-ear headphones with rich sound.', category: 'Electronics', price: 2499, stock: 20, image: 'https://placehold.co/600x400?text=Headphones' },
    { name: 'Smart Watch', description: 'Everyday smartwatch with activity tracking.', category: 'Electronics', price: 3999, stock: 15, image: 'https://placehold.co/600x400?text=Smart+Watch' },
    { name: 'Everyday Backpack', description: 'A durable backpack for work, study and travel.', category: 'Accessories', price: 1299, stock: 30, image: 'https://placehold.co/600x400?text=Backpack' },
    { name: 'Classic T-Shirt', description: 'Soft cotton regular-fit t-shirt.', category: 'Fashion', price: 599, stock: 40, image: 'https://placehold.co/600x400?text=T-Shirt' }
  ]);
}
// Update product images
await Product.updateOne(
  { name: 'Wireless Headphones' },
  { $set: { image: '/images/headphones.jpg' } }
);

await Product.updateOne(
  { name: 'Smart Watch' },
  { $set: { image: '/images/smart-watch.jpg' } }
);

await Product.updateOne(
  { name: 'Everyday Backpack' },
  { $set: { image: '/images/backpack.jpg' } }
);

await Product.updateOne(
  { name: 'Classic T-Shirt' },
  { $set: { image: '/images/tshirt.jpg' } }
);
console.log('Seed complete. Admin: admin@shopsphere.local / Admin123!');
await mongoose.disconnect();
