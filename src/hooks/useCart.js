import { useState, useCallback } from 'react';

export const useCart = () => {
  const [cartItems, setCartItems] = useState({});
  const [errors, setErrors] = useState({});

  const updateQuantity = useCallback((productId, quantity, maxQuantity) => {
    setCartItems(prev => {
      const newItems = { ...prev };
      
      if (quantity <= 0) {
        delete newItems[productId];
      } else if (quantity <= maxQuantity) {
        newItems[productId] = quantity;
      }
      
      return newItems;
    });

    // Handle error messages
    if (quantity > maxQuantity) {
      setErrors(prev => ({
        ...prev,
        [productId]: `Maximum ${maxQuantity} allowed per order. Please place another order if required.`
      }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[productId];
        return newErrors;
      });
    }
  }, []);

  const getTotalItems = useCallback(() => {
    return Object.values(cartItems).reduce((total, quantity) => total + quantity, 0);
  }, [cartItems]);

  const getQuantity = useCallback((productId) => {
    return cartItems[productId] || 0;
  }, [cartItems]);

  const getError = useCallback((productId) => {
    return errors[productId] || null;
  }, [errors]);

  return {
    updateQuantity,
    getTotalItems,
    getQuantity,
    getError
  };
};