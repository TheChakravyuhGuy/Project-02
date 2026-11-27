import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
export default function ProductCard({ product }) {
  const { add } = useCart();
  return <article className="card overflow-hidden group">
    <Link to={`/products/${product._id}`} className="block bg-slate-100 aspect-[4/3] overflow-hidden">
      <img src={product.image || 'https://placehold.co/600x450?text=ShopSphere'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
    </Link>
    <div className="p-4">
      <p className="text-xs uppercase tracking-wider text-brand font-bold">{product.category}</p>
      <Link to={`/products/${product._id}`} className="font-bold mt-1 block hover:text-brand">{product.name}</Link>
      <div className="flex items-center justify-between mt-4">
        <span className="font-extrabold text-lg">₹{product.price.toLocaleString('en-IN')}</span>
        <button className="btn text-xs px-3 py-2" disabled={product.stock < 1} onClick={() => add(product)}>{product.stock ? 'Add to cart' : 'Sold out'}</button>
      </div>
    </div>
  </article>;
}
