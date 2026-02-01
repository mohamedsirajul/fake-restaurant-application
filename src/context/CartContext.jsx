import { createContext, useContext, useState, useEffect } from 'react';

const CART_KEY = 'restaurant_cart';

const CartContext = createContext(null);

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return { restaurants: [] };
    const parsed = JSON.parse(raw);
    // Migrate old format to new multi-restaurant format
    if (parsed.restaurantId && parsed.items) {
      return {
        restaurants: [{
          restaurantId: parsed.restaurantId,
          restaurantName: parsed.restaurantName ?? 'Restaurant',
          items: parsed.items,
        }],
      };
    }
    return {
      restaurants: Array.isArray(parsed.restaurants) ? parsed.restaurants : [],
    };
  } catch {
    return { restaurants: [] };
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
      const rid = String(restaurantId);
      const rname = restaurantName ?? 'Restaurant';
      const restIndex = prev.restaurants.findIndex((r) => String(r.restaurantId) === rid);

      let restaurants;
      if (restIndex >= 0) {
        const rest = prev.restaurants[restIndex];
        const existing = rest.items.find((i) => (i.itemId ?? i.itemName) === (itemIdVal ?? nameVal));
        const newItems = existing
          ? rest.items.map((i) =>
              (i.itemId ?? i.itemName) === (itemIdVal ?? nameVal)
                ? { ...i, quantity: (i.quantity || 1) + 1 }
                : i
            )
          : [...rest.items, { itemId: itemIdVal, itemName: nameVal, price: priceVal, quantity: 1 }];

        restaurants = prev.restaurants.map((r, i) =>
          i === restIndex ? { ...r, items: newItems } : r
        );
      } else {
        restaurants = [
          ...prev.restaurants,
          {
            restaurantId: rid,
            restaurantName: rname,
            items: [{ itemId: itemIdVal, itemName: nameVal, price: priceVal, quantity: 1 }],
          },
        ];
      }
      return { restaurants };
    });
  };

  const isItemMatch = (i, itemKey) => {
    const id = i.itemId ?? i.itemName;
    const name = i.itemName ?? i.itemId;
    return id === itemKey || name === itemKey || String(id) === String(itemKey);
  };

  const updateQuantity = (restaurantId, itemKey, delta) => {
    setCartState((prev) => {
      const rid = String(restaurantId);
      const newRestaurants = prev.restaurants
        .map((r) => {
          if (String(r.restaurantId) !== rid) return r;
          const newItems = r.items
            .map((i) => {
              if (!isItemMatch(i, itemKey)) return i;
              const qty = Math.max(0, (i.quantity || 1) + delta);
              return qty === 0 ? null : { ...i, quantity: qty };
            })
            .filter(Boolean);
          return newItems.length === 0 ? null : { ...r, items: newItems };
        })
        .filter(Boolean);
      return { restaurants: newRestaurants };
    });
  };

  const removeFromCart = (restaurantId, itemKey) => {
    setCartState((prev) => {
      const rid = String(restaurantId);
      const newRestaurants = prev.restaurants
        .map((r) => {
          if (String(r.restaurantId) !== rid) return r;
          const newItems = r.items.filter((i) => !isItemMatch(i, itemKey));
          return newItems.length === 0 ? null : { ...r, items: newItems };
        })
        .filter(Boolean);
      return { restaurants: newRestaurants };
    });
  };

  const removeRestaurantFromCart = (restaurantId) => {
    setCartState((prev) => ({
      restaurants: prev.restaurants.filter((r) => String(r.restaurantId) !== String(restaurantId)),
    }));
  };

  const clearCart = () => {
    setCartState({ restaurants: [] });
  };

  const cartCount = cart.restaurants.reduce(
    (sum, r) => sum + r.items.reduce((s, i) => s + (i.quantity || 1), 0),
    0
  );
  const cartTotal = cart.restaurants.reduce(
    (sum, r) =>
      sum + r.items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 1), 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        removeRestaurantFromCart,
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
