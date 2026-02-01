import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRestaurantById, getRestaurantMenu } from '../restaurant';
import { useCart } from '../context/CartContext';

const RESTAURANT_BG = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200';

export function RestaurantMenuPage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(true);
  const [menuLoading, setMenuLoading] = useState(true);
  const { addToCart, cartCount } = useCart();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getRestaurantById(id).then((restRes) => {
      if (restRes.success) {
        const data = Array.isArray(restRes.restaurant) ? restRes.restaurant[0] : restRes.restaurant;
        setRestaurant(data);
      }
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    if (!id) return;
    setMenuLoading(true);
    getRestaurantMenu(id, sortBy || undefined).then((menuRes) => {
      if (menuRes.success) setMenuItems(menuRes.items);
      setMenuLoading(false);
    });
  }, [id, sortBy]);

  const handleAddToCart = (item) => {
    addToCart(id, restaurant?.restaurantName ?? restaurant?.name ?? 'Restaurant', item);
  };

  const restaurantName = restaurant?.restaurantName ?? restaurant?.name ?? 'Restaurant';
  const address = restaurant?.address ?? '';
  const cuisineType = restaurant?.type ?? '';

  if (loading && !restaurant) {
    return (
      <div className="restaurant-menu-page">
        <div className="menu-page-loading">
          <div className="spinner" />
          <p>Loading restaurant...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="restaurant-menu-page">
      {/* Restaurant header - Zomato style */}
      <div className="restaurant-menu-header">
        <div className="restaurant-menu-header-bg">
          <img src={RESTAURANT_BG} alt="" />
          <div className="restaurant-menu-header-overlay" />
        </div>
        <div className="restaurant-menu-header-content">
          <Link to="/products" className="back-link">← Back to Restaurants</Link>
          <h1>{restaurantName}</h1>
          {address && <p className="restaurant-address">{address}</p>}
          {cuisineType && <span className="restaurant-cuisine-badge">{cuisineType}</span>}
        </div>
      </div>

      {/* Menu section */}
      <div className="restaurant-menu-content">
        <div className="menu-toolbar">
          <h2>Menu</h2>
          <div className="menu-sort-control">
            <label>Sort by price:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="">Recommended</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </select>
          </div>
        </div>

        {menuLoading ? (
          <div className="menu-page-loading">
            <div className="spinner" />
            <p>Loading menu...</p>
          </div>
        ) : menuItems.length === 0 ? (
          <div className="menu-empty">
            <p>No menu items available.</p>
            <Link to="/products">Browse other restaurants</Link>
          </div>
        ) : (
          <div className="menu-items-grid">
            {menuItems.map((item) => (
              <MenuProductCard key={item.itemID ?? item.id ?? item.itemName ?? Math.random()} item={item} onAddToCart={() => handleAddToCart(item)} />
            ))}
          </div>
        )}
      </div>

      {cartCount > 0 && (
        <Link to="/order" className="cart-float">
          🛒 View Cart ({cartCount})
        </Link>
      )}
    </div>
  );
}

function MenuProductCard({ item, onAddToCart }) {
  const name = item.itemName ?? item.name ?? 'N/A';
  const desc = item.itemDescription ?? item.description ?? '';
  const price = item.itemPrice ?? item.price ?? 0;
  const image = item.imageUrl ?? item.image ?? null;
  return (
    <div className="menu-product-card">
      <div className="menu-product-card-inner">
        {image && (
          <div className="menu-product-image">
            <img src={image} alt={name} onError={(e) => { e.target.parentElement.style.display = 'none'; }} />
          </div>
        )}
        <div className="menu-product-body">
          <h4>{name}</h4>
          {desc && <p className="menu-product-desc">{desc}</p>}
          <div className="menu-product-footer">
            <span className="menu-product-price">₹{typeof price === 'number' ? price.toFixed(0) : price}</span>
            <button type="button" onClick={onAddToCart} className="btn-add-cart">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
