import React, { createContext, useState, ReactNode } from 'react';

export type Product = { id: string; name: string; price: number };

type ProductsContextType = {
  products: Product[];
  createProduct: (p: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, p: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
};

export const ProductsContext = createContext<ProductsContextType>({
  products: [],
  createProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {},
});

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Muscle Tee', price: 25 },
    { id: '2', name: 'Lifting Gloves', price: 15 },
  ]);

  // 👉 CREATE
  const createProduct = (p: Omit<Product, 'id'>) =>
    setProducts((prev) => [...prev, { ...p, id: Date.now().toString() }]);

  // 👉 UPDATE
  const updateProduct = (id: string, p: Partial<Product>) =>
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...p } : item)));

  // 👉 DELETE
  const deleteProduct = (id: string) =>
    setProducts((prev) => prev.filter((item) => item.id !== id));

  return (
    <ProductsContext.Provider
      value={{ products, createProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
