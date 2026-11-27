import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { items, update, remove, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!items.length) return <main className="container py-20 text-center"><h1 className="text-3xl font-black">Your cart is empty</h1><p className="text-slate-500 mt-2">A good find is just around the corner.</p><Link className="btn mt-6" to="/">Start shopping</Link></main>;
  return <main className="container py-12 max-w-4xl"><h1 className="text-3xl font-black mb-7">Your shopping cart</h1>
    <div className="space-y-3">{items.map(item => <div key={item._id} className="card p-4 flex gap-4 items-center">
      <img src={item.image || 'https://placehold.co/120?text=Item'} className="w-20 h-20 rounded-xl object-cover" alt={item.name}/>
      <div className="flex-1"><p className="font-bold">{item.name}</p><p className="text-slate-500 text-sm">₹{item.price.toLocaleString('en-IN')}</p>
        <div className="flex items-center gap-3 mt-2"><button className="p-1" onClick={() => update(item._id, item.quantity-1)}><Minus size={15}/></button><span>{item.quantity}</span><button className="p-1" onClick={() => update(item._id, item.quantity+1)}><Plus size={15}/></button></div>
      </div><p className="font-bold">₹{(item.price*item.quantity).toLocaleString('en-IN')}</p><button onClick={() => remove(item._id)} aria-label="Remove item"><Trash2 size={18} className="text-red-500"/></button>
    </div>)}</div>
    <div className="card p-5 mt-6 flex items-center justify-between"><div><p className="text-slate-500 text-sm">Subtotal</p><p className="text-2xl font-black">₹{total.toLocaleString('en-IN')}</p></div><button className="btn" onClick={() => navigate(user ? '/checkout' : '/login')}>Continue to checkout</button></div>
  </main>;
}
