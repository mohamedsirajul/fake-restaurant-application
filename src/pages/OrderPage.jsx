import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from '../context/ApiContext';
import { useCart } from '../context/CartContext';
import { makeOrder } from '../orders';

export function OrderPage() {
  const navigate = useNavigate();
  const { apiKey } = useApi();
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [placing, setPlacing] = useState(false);

  const { restaurantId, restaurantName, items } = cart;

  const handlePlaceOrder = async () => {
    if (!apiKey) {
      setMessage('Please login to place an order.');
      setIsError(true);
      navigate('/login');
      return;
    }
    if (!restaurantId || items.length === 0) {
      setMessage('Your cart is empty.');
      setIsError(true);
      return;
    }
    setPlacing(true);
    setMessage('');
    const menuDTO = items.map((i) => ({
      itemName: i.itemName ?? i.name,
      quantity: i.quantity || 1,
    }));
    const result = await makeOrder(restaurantId, menuDTO);
    setPlacing(false);
    if (result.success) {
      setMessage('Order placed successfully!');
      setIsError(false);
      clearCart();
      setTimeout(() => navigate('/products'), 2000);
    } else {
      setMessage(result.message || 'Failed to place order.');
      setIsError(true);
    }
  };

  if (!restaurantId || items.length === 0) {
    return (
      <div className="page order-page">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add items from the products page to place an order.</p>
          <Link to="/products">Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page order-page">
      <div className="products-hero" style={{ marginBottom: '1.5rem' }}>
        <h1>Your Order</h1>
        <p>Review your cart and place order</p>
      </div>
      <div className="order-content card">
        <h2>Order from: {restaurantName ?? 'Restaurant'}</h2>
        <div className="cart-items">
          {items.map((i) => (
            <div key={i.itemName ?? i.itemId} className="cart-item-row">
              <div className="cart-item-info">
                <span className="cart-item-name">{i.itemName ?? i.name}</span>
                <span className="cart-item-price">₹{(i.price || 0) * (i.quantity || 1)}</span>
              </div>
              <div className="cart-item-actions">
                <button type="button" onClick={() => updateQuantity(i.itemName ?? i.itemId, -1)}>−</button>
                <span className="cart-item-qty">{i.quantity || 1}</span>
                <button type="button" onClick={() => updateQuantity(i.itemName ?? i.itemId, 1)}>+</button>
                <button type="button" onClick={() => removeFromCart(i.itemName ?? i.itemId)} className="btn-remove">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="order-total">
          <strong>Total: ₹{cartTotal.toFixed(2)}</strong>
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
            {placing ? 'Placing...' : apiKey ? 'Place Order' : 'Login to Place Order'}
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
