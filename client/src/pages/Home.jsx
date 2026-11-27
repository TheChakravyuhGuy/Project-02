import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import { Search, Sparkles } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/products', { params: { search: query } }).then(({ data }) => { setProducts(data.products); setError(''); })
      .catch(() => setError('Could not load products. Make sure the backend is running.'));
  }, [query]);
  return <main>
    <section className="bg-gradient-to-br from-[#171b3a] via-[#30347c] to-[#5b5ce2] text-white">
      <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div><p className="text-indigo-200 font-bold text-sm flex items-center gap-2"><Sparkles size={16}/> YOUR EVERYDAY MARKETPLACE</p>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mt-4">Find your next <span className="text-indigo-200">favorite</span> thing.</h1>
          <p className="text-indigo-100 mt-5 max-w-lg">Thoughtful picks for work, play and everything in between. Discover products you'll love.</p>
          <a href="#products" className="btn bg-white text-indigo-800 mt-7">Explore products</a>
        </div>
        <div className="rounded-3xl bg-white/10 border border-white/20 p-4 rotate-1">
          <img className="rounded-2xl w-full aspect-[5/3] object-cover" src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1000" alt="Curated shopping selection"/>
        </div>
      </div>
    </section>
    <section id="products" className="container py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div><p className="text-brand text-xs font-black tracking-widest">THE COLLECTION</p><h2 className="text-3xl font-black mt-1">Shop the latest</h2></div>
        <form className="flex gap-2 w-full sm:w-80" onSubmit={(e) => { e.preventDefault(); setQuery(search); }}>
          <input className="field" placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)}/>
          <button className="btn px-3"><Search size={18}/></button>
        </form>
      </div>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {products.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{products.map(p => <ProductCard key={p._id} product={p}/>)}</div> :
        <div className="card p-12 text-center text-slate-500">No products found. Try another search.</div>}
    </section>
  </main>;
}
