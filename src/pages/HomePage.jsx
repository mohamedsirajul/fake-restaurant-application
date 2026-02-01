import { Link } from 'react-router-dom';
import { useApi } from '../context/ApiContext';

export function HomePage() {
  const { apiKey } = useApi();

  return (
    <div className="page home-page">
      <div className="home-hero">
        <h1>BiteBox</h1>
        <p>Order food from your favorite restaurants</p>
        <div className="home-search-box">
          <input type="text" placeholder="Search for restaurants or cuisine..." readOnly />
        </div>
        <div className="home-actions">
          <Link to="/products" className="home-btn primary">
            Browse Restaurants
          </Link>
          <Link to="/order" className="home-btn secondary">
            View Cart
          </Link>
          {apiKey ? (
            <Link to="/admin" className="home-btn admin">
              Admin
            </Link>
          ) : (
            <>
              <Link to="/login" className="home-btn secondary">
                Login
              </Link>
              <Link to="/register" className="home-btn secondary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
