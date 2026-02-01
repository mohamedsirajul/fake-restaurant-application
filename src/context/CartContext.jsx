import { createContext, useContext, useState, useEffect } from 'react';

const CART_KEY = 'restaurant_cart';

const CartContext = createContext(null);

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return { restaurantId: null, restaurantName: null, items: [] };
    const parsed = JSON.parse(raw);
    return {
      restaurantId: parsed.restaurantId ?? null,
      restaurantName: parsed.restaurantName ?? null,
      items: Array.isArray(parsed.items) ? parsed.items : [],
    };
  } catch {
    return { restaurantId: null, restaurantName: null, items: [] };
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (e) {
    console.warn('Failed to save cart', e);
  }
}

export function CartProvider({ children }) {
  const [cart, setCartState] = useState(loadCart);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  const addToCart = (restaurantId, restaurantName, item) => {
    const { itemName, itemID, name, id, itemPrice, price } = item;
    const nameVal = itemName ?? name ?? 'Unknown';
    const priceVal = itemPrice ?? price ?? 0;
    const itemIdVal = itemID ?? id ?? nameVal;

    setCartState((prev) => {
      if (prev.restaurantId && prev.restaurantId !== String(restaurantId)) {
        if (window.confirm('Your cart has items from another restaurant. Replace with this restaurant?')) {
          return {
            restaurantId: String(restaurantId),
            restaurantName: restaurantName ?? prev.restaurantName,
            items: [{ itemId: itemIdVal, itemName: nameVal, price: priceVal, quantity: 1 }],
          };
        }
        return prev;
      }
      const existing = prev.items.find((i) => (i.itemId ?? i.itemName) === (itemIdVal ?? nameVal));
      let newItems;
      if (existing) {
        newItems = prev.items.map((i) =>
          (i.itemId ?? i.itemName) === (itemIdVal ?? nameVal)
            ? { ...i, quantity: (i.quantity || 1) + 1 }
            : i
        );
      } else {
        newItems = [...prev.items, { itemId: itemIdVal, itemName: nameVal, price: priceVal, quantity: 1 }];
      }
      return {
        restaurantId: String(restaurantId),
        restaurantName: restaurantName ?? prev.restaurantName,
        items: newItems,
      };
    });
  };

  const updateQuantity = (itemNameOrId, delta) => {
    setCartState((prev) => {
      const newItems = prev.items
        .map((i) => {
          const match = (i.itemId ?? i.itemName) === itemNameOrId;
          if (!match) return i;
          const qty = Math.max(0, (i.quantity || 1) + delta);
          return qty === 0 ? null : { ...i, quantity: qty };
        })
        .filter(Boolean);
      if (newItems.length === 0) {
        return { restaurantId: null, restaurantName: null, items: [] };
      }
      return { ...prev, items: newItems };
    });
  };

  const removeFromCart = (itemNameOrId) => {
    setCartState((prev) => {
      const newItems = prev.items.filter((i) => (i.itemId ?? i.itemName) !== itemNameOrId);
      if (newItems.length === 0) {
        return { restaurantId: null, restaurantName: null, items: [] };
      }
      return { ...prev, items: newItems };
    });
  };

  const clearCart = () => {
    setCartState({ restaurantId: null, restaurantName: null, items: [] });
  };

  const cartCount = cart.items.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const cartTotal = cart.items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
