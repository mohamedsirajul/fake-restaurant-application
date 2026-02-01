import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from '../context/ApiContext';
import { useCart } from '../context/CartContext';
import { makeOrder } from '../orders';

export function OrderPage() {
  const navigate = useNavigate();
  const { apiKey } = useApi();
  const { cart, updateQuantity, removeFromCart, removeRestaurantFromCart, clearCart, cartTotal } = useCart();
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [placing, setPlacing] = useState(false);

  const { restaurants } = cart;
  const hasItems = restaurants.length > 0 && restaurants.some((r) => r.items.length > 0);

  const handlePlaceOrder = async () => {
    if (!apiKey) {
      setMessage('Please login to place an order.');
      setIsError(true);
      navigate('/login');
      return;
    }
    if (!hasItems) {
      setMessage('Your cart is empty.');
      setIsError(true);
      return;
    }
    setPlacing(true);
    setMessage('');
    let allSuccess = true;
    let lastError = '';

    for (const rest of restaurants) {
      if (rest.items.length === 0) continue;
      const menuDTO = rest.items.map((i) => ({
        itemName: i.itemName ?? i.name,
        quantity: i.quantity || 1,
      }));
      const result = await makeOrder(rest.restaurantId, menuDTO);
      if (!result.success) {
        allSuccess = false;
        lastError = result.message || 'Order failed';
      }
    }

    setPlacing(false);
    if (allSuccess) {
      setMessage(`Order placed successfully! ${restaurants.length} restaurant(s).`);
      setIsError(false);
      clearCart();
      setTimeout(() => navigate('/products'), 2000);
    } else {
      setMessage(lastError || 'Some orders failed.');
      setIsError(true);
    }
  };

  if (!hasItems) {
    return (
      <div className="page order-page">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add items from restaurants to place an order.</p>
          <Link to="/products">Browse Restaurants</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page order-page">
      <div className="products-hero" style={{ marginBottom: '1.5rem' }}>
        <h1>Your Order</h1>
        <p>Review your cart and place order from {restaurants.length} restaurant(s)</p>
      </div>
      <div className="order-content card">
        {restaurants.map((rest) => (
          <div key={rest.restaurantId} className="cart-restaurant-group">
            <div className="cart-restaurant-header">
              <h3>{rest.restaurantName ?? 'Restaurant'}</h3>
              <button
                type="button"
                onClick={() => removeRestaurantFromCart(rest.restaurantId)}
                className="btn-remove-restaurant"
              >
                Remove all
              </button>
            </div>
            <div className="cart-items">
              {rest.items.map((i, idx) => {
                const itemKey = i.itemId ?? i.itemName ?? i.name ?? `item-${idx}`;
                return (
                  <div key={`${rest.restaurantId}-${itemKey}`} className="cart-item-row">
                    <div className="cart-item-info">
                      <span className="cart-item-name">{i.itemName ?? i.name}</span>
                      <span className="cart-item-price">₹{((i.price || 0) * (i.quantity || 1)).toFixed(0)}</span>
                    </div>
                    <div className="cart-item-actions">
                      <button type="button" onClick={() => updateQuantity(rest.restaurantId, itemKey, -1)}>−</button>
                      <span className="cart-item-qty">{i.quantity || 1}</span>
                      <button type="button" onClick={() => updateQuantity(rest.restaurantId, itemKey, 1)}>+</button>
                      <button type="button" onClick={() => removeFromCart(rest.restaurantId, itemKey)} className="btn-remove">
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div className="order-total">
          <strong>Total: ₹{cartTotal.toFixed(0)}</strong>
        </div>
        {message && (
          <p className={`message ${isError ? 'error' : ''}`}>{message}</p>
        )}
        <div className="order-actions">
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={placing || !apiKey}
          >
            {placing ? 'Placing...' : apiKey ? 'Place All Orders' : 'Login to Place Order'}
          </button>
          {!apiKey && (
            <Link to="/login" className="btn-link">Login</Link>
          )}
          <Link to="/products" className="btn-link">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
