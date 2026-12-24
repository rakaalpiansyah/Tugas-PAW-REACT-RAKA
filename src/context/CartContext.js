import React, { createContext, useState, useContext } from 'react';

// 1. Membuat Context
const CartContext = createContext();

// 2. Membuat custom hook untuk mempermudah penggunaan context
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Membuat Provider Komponen
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Fungsi untuk menambah item ke keranjang
  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  const decreaseQuantity = (itemId) => {
    setCartItems((items) => items.map((item) =>
      item.id === itemId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  // Fungsi untuk menghapus item dari keranjang
  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };
  
  // Nilai yang akan disediakan untuk komponen lain
  const value = {
    cartItems,
    addToCart,
    decreaseQuantity,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};