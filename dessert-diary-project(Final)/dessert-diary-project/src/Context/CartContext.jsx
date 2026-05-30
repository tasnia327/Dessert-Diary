import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [modalItem, setModalItem] = useState(null);

  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...item, qty }];
    });
  };

  const openOrder = (item) => setModalItem(item);
  const closeOrder = () => setModalItem(null);

  const updateCartQty = (itemName, qty) => {
    setCart((prev) =>
      prev.map((i) =>
        i.name === itemName ? { ...i, qty: Math.max(1, qty) } : i
      )
    );
  };

  const removeFromCart = (itemName) => {
    setCart((prev) => prev.filter((i) => i.name !== itemName));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        modalItem,
        addToCart,
        openOrder,
        closeOrder,
        updateCartQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
