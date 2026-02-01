import { Outlet, Link } from 'react-router-dom';
import { useApi } from '../context/ApiContext';
import { useCart } from '../context/CartContext';

export function Layout() {
  const { apiKey, setApiKey, loading } = useApi();
  const { cartCount } = useCart();

  return (
    <>
      {loading && (
        <div className="loading-overlay" aria-hidden="false">
          <div className="spinner" />
          <span>Loading…</span>
        </div>
      )}
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          BiteBox
        </Link>
        <div className="nav-links">
          <Link to="/products">Products</Link>
          <Link to="/order">
            Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          {apiKey ? (
            <>
              <Link to="/admin">Admin</Link>
              <button
                type="button"
                className="nav-logout"
                onClick={() => setApiKey(null)}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}
