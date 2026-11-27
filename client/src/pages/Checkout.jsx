import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ fullName:'', phone:'', address:'', city:'', postalCode:'' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      await api.post('/orders', { items: items.map(x => ({ productId:x._id, quantity:x.quantity })), shippingAddress:address });
      clear(); navigate('/orders', { replace:true });
    } catch (err) { setError(err.response?.data?.message || 'Could not place order'); }
    finally { setBusy(false); }
  };
  if (!items.length) return <div className="container py-16">Your cart is empty.</div>;
  return <main className="container max-w-2xl py-12"><h1 className="text-3xl font-black">Checkout</h1><p className="text-slate-500 mt-2">Cash on delivery is enabled for this demo.</p>
    <form onSubmit={submit} className="card p-6 mt-6 space-y-4">
      {Object.entries({fullName:'Full name', phone:'Phone number', address:'Street address', city:'City', postalCode:'Postal code'}).map(([key,label]) =>
        <label key={key} className="block text-sm font-semibold">{label}<input className="field mt-1" required value={address[key]} onChange={e => setAddress({...address,[key]:e.target.value})}/></label>)}
      <div className="border-t pt-4 flex justify-between font-bold"><span>Total (COD)</span><span>₹{total.toLocaleString('en-IN')}</span></div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
      <button className="btn w-full" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
    </form>
  </main>;
}
