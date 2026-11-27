import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Admin from './pages/Admin';

function NotFound() {
  return <main className="container py-24 text-center"><h1 className="text-4xl font-black">404</h1><p className="text-slate-500 mt-2">This page wandered off.</p><a className="btn mt-5" href="/">Back to shop</a></main>;
}
export default function App() {
  return <BrowserRouter><Navbar/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Auth/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/products/:id" element={<ProductDetails/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route element={<ProtectedRoute/>}>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/orders" element={<Orders/>}/>
    </Route>
    <Route element={<ProtectedRoute admin/>}><Route path="/admin" element={<Admin/>}/></Route>
    <Route path="*" element={<NotFound/>}/>
  </Routes><footer className="border-t border-slate-200 mt-16 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} ShopSphere · Built with the MERN stack</footer></BrowserRouter>;
}
