import React, { createContext, useState, ReactNode } from 'react';

type CartItem = { id: string, qty: number };
type CartContextType = {
  cart: CartItem[];
  addToCart: (id:string) => void;
};

export const CartContext = createContext<CartContextType>({
  cart: [], addToCart: ()=>{}
});

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const addToCart = (id: string) => setCart([...cart, { id, qty:1 }]);
  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}
