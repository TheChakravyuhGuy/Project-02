import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api.get('/orders/my').then(({data}) => setOrders(data.orders)).catch(() => setError('Could not load orders')); }, []);
  return <main className="container py-12"><h1 className="text-3xl font-black mb-7">My orders</h1>{error && <p className="text-red-600">{error}</p>}
    {!orders.length ? <div className="card p-10 text-center text-slate-500">No orders yet.</div> : <div className="space-y-4">{orders.map(o => <article key={o._id} className="card p-5">
      <div className="flex justify-between gap-3"><div><p className="font-bold">Order #{o._id.slice(-8).toUpperCase()}</p><p className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleString()}</p></div><span className="text-sm font-bold text-brand">{o.status}</span></div>
      <div className="mt-4 space-y-1">{o.items.map((i,idx) => <p key={idx} className="text-sm text-slate-600">{i.name} × {i.quantity}</p>)}</div>
      <p className="font-black mt-4">Total: ₹{o.totalAmount.toLocaleString('en-IN')}</p>
    </article>)}</div>}
  </main>;
}
