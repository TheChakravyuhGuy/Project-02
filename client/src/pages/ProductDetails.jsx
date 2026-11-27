import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const { add } = useCart();
  useEffect(() => { api.get(`/products/${id}`).then(({data}) => setProduct(data.product)).catch(() => setError('Product not found')); }, [id]);
  if (error) return <div className="container py-20">{error}</div>;
  if (!product) return <div className="container py-20">Loading product…</div>;
  return <main className="container py-12">
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <img className="card w-full aspect-square object-cover" src={product.image || 'https://placehold.co/700?text=ShopSphere'} alt={product.name}/>
      <div><p className="text-brand font-bold text-sm uppercase">{product.category}</p><h1 className="text-4xl font-black mt-2">{product.name}</h1>
        <p className="text-slate-600 leading-7 mt-5">{product.description}</p><p className="text-3xl font-black mt-6">₹{product.price.toLocaleString('en-IN')}</p>
        <p className="text-sm text-slate-500 mt-2">{product.stock} available</p>
        <button className="btn mt-6" disabled={!product.stock} onClick={() => add(product)}>Add to cart</button>
      </div>
    </div>
  </main>;
}
