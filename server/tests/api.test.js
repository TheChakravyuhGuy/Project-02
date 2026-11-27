import request from 'supertest';
import app from '../app.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

describe('ShopSphere API', () => {
  test('health endpoint responds', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('registers a customer and returns a token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User', email: 'test@example.com', password: 'Password123'
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user.role).toBe('customer');
  });

  test('rejects product creation without admin privileges', async () => {
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Customer', email: 'customer@example.com', password: 'Password123'
    });
    const res = await request(app).post('/api/products')
      .set('Authorization', `Bearer ${reg.body.token}`)
      .send({ name: 'Test', description: 'Description', category: 'Test', price: 10, stock: 2 });
    expect(res.status).toBe(403);
  });

  test('lists active products', async () => {
    await Product.create({ name: 'Test Product', description: 'A product', category: 'Test', price: 100, stock: 5 });
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.products).toHaveLength(1);
  });
});
