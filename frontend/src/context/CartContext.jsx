import React, { createContext, useContext, useState, useEffect } from 'react';
import { safeGetLocalStorage, safeSetLocalStorage } from '../utils/storage';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = safeGetLocalStorage('oxidur_cart');
      if (savedCart === null || savedCart === 'undefined') return [];
      const parsed = JSON.parse(savedCart);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Error parsing cart from localStorage:', error);
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    safeSetLocalStorage('oxidur_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prevCart) => {
      // Find if item already exists with SAME id, variant AND color
      const existingItemIndex = prevCart.findIndex(
        (item) => 
          item.id === product.id && 
          item.variant === product.variant && 
          item.color === product.color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex] = {
          ...newCart[existingItemIndex],
          quantity: newCart[existingItemIndex].quantity + product.quantity
        };
        return newCart;
      }
      return [...prevCart, product];
    });
    // Open drawer when adding item
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = (Array.isArray(cartItems) ? cartItems : []).reduce((total, item) => total + (item.price || 0) * (item.quantity || 0), 0);
  const cartCount = (Array.isArray(cartItems) ? cartItems : []).reduce((count, item) => count + (item.quantity || 0), 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
