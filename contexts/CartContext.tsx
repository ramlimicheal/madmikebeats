import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Beat } from '../types';

export interface CartItem {
  beat: Beat;
  licenseType: 'basic' | 'premium' | 'exclusive';
  price: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (beat: Beat, licenseType: 'basic' | 'premium' | 'exclusive') => void;
  removeFromCart: (beatId: number, licenseType: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (beat: Beat, licenseType: 'basic' | 'premium' | 'exclusive') => {
    const price = beat.price[licenseType];

    // Check if item already exists in cart
    const existingItem = cart.find(
      item => item.beat.id === beat.id && item.licenseType === licenseType
    );

    if (existingItem) {
      alert('This item is already in your cart!');
      return;
    }

    setCart([...cart, { beat, licenseType, price }]);
  };

  const removeFromCart = (beatId: number, licenseType: string) => {
    setCart(cart.filter(
      item => !(item.beat.id === beatId && item.licenseType === licenseType)
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);
  const cartCount = cart.length;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
