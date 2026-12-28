import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type Service } from '../data/catalogue';

export interface CartItem {
  service: Service;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (service: Service) => void;
  removeFromCart: (serviceId: string) => void;
  updateQuantity: (serviceId: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kwasans_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const addToCart = useCallback((service: Service) => {
    setItems(prev => {
      const existing = prev.find(i => i.service.id === service.id);
      const newItems = existing
        ? prev.map(i => i.service.id === service.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { service, quantity: 1 }];
      localStorage.setItem('kwasans_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const removeFromCart = useCallback((serviceId: string) => {
    setItems(prev => {
      const newItems = prev.filter(i => i.service.id !== serviceId);
      localStorage.setItem('kwasans_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, []);

  const updateQuantity = useCallback((serviceId: string, qty: number) => {
    if (qty <= 0) { removeFromCart(serviceId); return; }
    setItems(prev => {
      const newItems = prev.map(i => i.service.id === serviceId ? { ...i, quantity: qty } : i);
      localStorage.setItem('kwasans_cart', JSON.stringify(newItems));
      return newItems;
    });
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
    localStorage.setItem('kwasans_cart', JSON.stringify([]));
  }, []);

  const total = items.reduce((sum, i) => sum + i.service.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
