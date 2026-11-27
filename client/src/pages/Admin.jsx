import { useEffect, useState } from 'react';
import api from '../services/api';

const empty = { name:'', description:'', category:'', image:'', price:'', stock:'' };
export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const load = async () => {
    const [p,o] = await Promise.all([api.get('/products'), api.get('/orders')]);
    setProducts(p.data.products); setOrders(o.data.orders);
  };
  useEffect(() => { load().catch(() => setError('Unable to load admin data')); }, []);
  const create = async (e) => {
    e.preventDefault(); setError('');
    try { const payload = {...form, price:Number(form.price), stock:Number(form.stock)}; if (editingId) await api.put(`/products/${editingId}`, payload); else await api.post('/products', payload); setForm(empty); setEditingId(null); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not create product'); }
  };
  const archive = async (id) => { await api.delete(`/products/${id}`); await load(); };
  const status = async (id, value) => { await api.patch(`/orders/${id}/status`, {status:value}); await load(); };
  return <main className="container py-10 space-y-10"><div><p className="text-brand text-xs font-black tracking-widest">CONTROL CENTER</p><h1 className="text-3xl font-black mt-1">Admin dashboard</h1></div>
    <section className="card p-6"><h2 className="text-xl font-black mb-4">Add a product</h2><form onSubmit={create} className="grid md:grid-cols-2 gap-3">
      {Object.entries({name:'Product name', description:'Description', category:'Category', image:'Image URL', price:'Price (₹)', stock:'Stock quantity'}).map(([key,label]) =>
        <label key={key} className="text-sm font-semibold">{label}<input className="field mt-1" required value={form[key]} type={['price','stock'].includes(key)?'number':'text'} min={['price','stock'].includes(key)?'0':undefined} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>)}
      <div className="md:col-span-2 flex gap-2"><button className="btn">{editingId ? 'Save changes' : 'Create product'}</button>{editingId && <button type="button" className="btn btn-secondary" onClick={() => { setForm(empty); setEditingId(null); }}>Cancel edit</button>}</div>
    </form>{error && <p className="text-red-600 text-sm mt-3">{error}</p>}</section>
    <section><h2 className="text-xl font-black mb-4">Products ({products.length})</h2><div className="card divide-y">{products.map(p=><div key={p._id} className="p-4 flex justify-between items-center gap-3"><div><p className="font-bold">{p.name}</p><p className="text-sm text-slate-500">₹{p.price} · Stock {p.stock}</p></div><div className="flex gap-2"><button className="btn btn-secondary text-sm" onClick={()=>{setEditingId(p._id);setForm({name:p.name,description:p.description,category:p.category,image:p.image||'',price:String(p.price),stock:String(p.stock)});window.scrollTo({top:0,behavior:'smooth'});}}>Edit</button><button className="btn btn-secondary text-sm" onClick={()=>archive(p._id)}>Archive</button></div></div>)}</div></section>
    <section><h2 className="text-xl font-black mb-4">Customer orders ({orders.length})</h2><div className="space-y-3">{orders.map(o=><div key={o._id} className="card p-4 flex flex-wrap justify-between items-center gap-3"><div><p className="font-bold">{o.user?.name || 'Customer'} · ₹{o.totalAmount}</p><p className="text-xs text-slate-500">{o._id}</p></div><select className="field max-w-44" value={o.status} onChange={e=>status(o._id,e.target.value)}>{['Pending','Processing','Shipped','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select></div>)}</div></section>
  </main>;
}
