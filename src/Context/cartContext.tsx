// src/Context/cartContext.tsx
import { createContext, useEffect, useState, ReactNode } from "react";
import type { Product } from "../Component/Product.types";

type CartContextProviderProps = {
  children: ReactNode;
};

type CartContextType = {
  UserCart: Product[];
  addProduct: (id: number) => void;
  removeProduct: (id: number) => void;
  removeAll: () => void;
  plusProduct: (id: number) => void;
  minusProduct: (id: number) => void;
  shop: Product[];
};

export const CartContext = createContext<CartContextType>({
  UserCart: [],
  shop: [],
  addProduct: () => {},
  removeProduct: () => {},
  removeAll: () => {},
  plusProduct: () => {},
  minusProduct: () => {},
});

const CartContextProvider = ({ children }: CartContextProviderProps) => {
  const [UserCart, setUserCart] = useState<Product[]>([]);
  const [shop, setShop] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        // map کردن محصولات و اضافه کردن count
        const mappedData: Product[] = data.map((item: any) => ({
          ...item,
          count: 0,
        }));

        setShop(mappedData);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, []);

  const addProduct = (id: number) => {
    const product = shop.find((item) => item.id === id);
    if (product) {
      setUserCart((prev) => {
        const existing = prev.find((item) => item.id === id);
        if (!existing) {
          return [...prev, { ...product, count: 1 }];
        }
        return prev;
      });
    }
  };

  const removeProduct = (id: number) => {
    setUserCart((prev) => prev.filter((item) => item.id !== id));
  };

  const removeAll = () => {
    setUserCart([]);
  };

  const plusProduct = (id: number) => {
    setUserCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, count: item.count + 1 } : item
      )
    );
  };

  const minusProduct = (id: number) => {
    setUserCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, count: item.count - 1 } : item
        )
        .filter((item) => item.count > 0)
    );
  };

  return (
    <CartContext.Provider
      value={{
        addProduct,
        removeProduct,
        removeAll,
        plusProduct,
        minusProduct,
        UserCart,
        shop,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContextProvider;
