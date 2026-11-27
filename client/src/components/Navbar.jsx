import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  return <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
    <nav className="container h-16 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 font-black text-xl tracking-tight"><span className="bg-brand text-white rounded-xl p-2"><ShoppingBag size={18}/></span>ShopSphere</Link>
      <div className="flex items-center gap-5 text-sm font-semibold">
        <Link to="/" className="hover:text-brand">Shop</Link>
        {user && <Link to="/orders" className="hover:text-brand">My orders</Link>}
        {user?.role === 'admin' && <Link to="/admin" className="hover:text-brand">Admin</Link>}
        <Link to="/cart" className="relative hover:text-brand"><ShoppingCart size={21}/>{count > 0 && <span className="absolute -right-3 -top-2 bg-brand text-white text-[10px] rounded-full px-1.5 py-0.5">{count}</span>}</Link>
        {user ? <button onClick={() => { logout(); navigate('/'); }} className="flex items-center gap-1"><LogOut size={16}/> Logout</button> : <Link to="/login" className="flex items-center gap-1"><User size={16}/> Login</Link>}
      </div>
    </nav>
  </header>;
}
