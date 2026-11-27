import { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopsphere_cart') || '[]'); } catch { return []; }
  });
  useEffect(() => localStorage.setItem('shopsphere_cart', JSON.stringify(items)), [items]);
  const add = (product) => setItems((old) => {
    const found = old.find((x) => x._id === product._id);
    return found ? old.map((x) => x._id === product._id ? { ...x, quantity: Math.min(x.quantity + 1, product.stock) } : x)
      : [...old, { ...product, quantity: 1 }];
  });
  const update = (id, quantity) => setItems((old) => old.map((x) => x._id === id ? { ...x, quantity: Math.max(1, Math.min(Number(quantity), x.stock)) } : x));
  const remove = (id) => setItems((old) => old.filter((x) => x._id !== id));
  const clear = () => setItems([]);
  const count = items.reduce((sum, x) => sum + x.quantity, 0);
  const total = items.reduce((sum, x) => sum + x.price * x.quantity, 0);
  return <CartContext.Provider value={{ items, add, update, remove, clear, count, total }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
