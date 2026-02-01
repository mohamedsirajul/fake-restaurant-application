import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllRestaurants } from '../restaurant';
import { useCart } from '../context/CartContext';

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400';

export function ProductsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const { cartCount } = useCart();

  useEffect(() => {
    getAllRestaurants().then((r) => {
      setLoading(false);
      if (r.success) setRestaurants(r.list);
    });
  }, []);

  return (
    <div className="page products-page">
      <div className="products-hero">
        <h1>Restaurants Near You</h1>
        <p>Click on a restaurant to view its menu and order food</p>
      </div>

      {loading ? (
        <div className="products-loading">
          <div className="spinner" />
          <p>Loading restaurants...</p>
        </div>
      ) : restaurants.length === 0 ? (
        <div className="products-empty">
          <p>No restaurants found.</p>
        </div>
      ) : (
        <div className="restaurants-grid-zomato">
          {restaurants.map((r) => {
            const restId = r.restaurantID ?? r.id;
            return (
              <Link
                key={restId}
                to={`/restaurant/${restId}`}
                className="restaurant-card-link"
              >
                <div className="restaurant-card">
                  <div className="restaurant-card-image-wrap">
                    <img
                      src={PLACEHOLDER_IMAGE}
                      alt={r.restaurantName ?? r.name}
                      className="restaurant-card-image"
                    />
                    <span className="restaurant-card-cuisine">{r.type ?? 'Restaurant'}</span>
                  </div>
                  <div className="restaurant-card-body">
                    <h3 className="restaurant-card-name">{r.restaurantName ?? r.name}</h3>
                    <p className="restaurant-card-meta">{r.address ?? '—'}</p>
                    <span className="restaurant-card-cta">View Menu →</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {cartCount > 0 && (
        <Link to="/order" className="cart-float">
          🛒 Cart ({cartCount})
        </Link>
      )}
    </div>
  );
}
