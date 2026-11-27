import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      saveSession(data);
      navigate(location.state?.from || '/', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Something went wrong'); }
    finally { setBusy(false); }
  };
  return <main className="container py-14 max-w-md">
    <div className="card p-7">
      <p className="text-brand text-xs font-black tracking-widest">SHOPSPHERE ACCOUNT</p>
      <h1 className="text-3xl font-black mt-2">{isRegister ? 'Create account' : 'Welcome back'}</h1>
      <p className="text-slate-500 mt-2">{isRegister ? 'Join us and discover something great.' : 'Sign in to continue shopping.'}</p>
      <form onSubmit={submit} className="space-y-4 mt-7">
        {isRegister && <label className="block text-sm font-semibold">Full name<input className="field mt-1" required minLength="2" value={form.name} onChange={e => setForm({...form, name:e.target.value})}/></label>}
        <label className="block text-sm font-semibold">Email<input className="field mt-1" type="email" required value={form.email} onChange={e => setForm({...form, email:e.target.value})}/></label>
        <label className="block text-sm font-semibold">Password<input className="field mt-1" type="password" required minLength="8" value={form.password} onChange={e => setForm({...form, password:e.target.value})}/></label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</button>
      </form>
      <p className="text-sm text-slate-500 mt-5 text-center">{isRegister ? 'Already registered?' : "Don't have an account?"} <Link className="text-brand font-bold" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create one'}</Link></p>
    </div>
  </main>;
}
