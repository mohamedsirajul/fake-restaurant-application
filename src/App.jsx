import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ApiProvider } from './context/ApiContext';
import { CartProvider } from './context/CartContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { ProductsPage } from './pages/ProductsPage';
import { OrderPage } from './pages/OrderPage';
import { RestaurantMenuPage } from './pages/RestaurantMenuPage';

export function App() {
  return (
    <BrowserRouter>
      <ApiProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="restaurant/:id" element={<RestaurantMenuPage />} />
              <Route path="order" element={<OrderPage />} />
            </Route>
          </Routes>
        </CartProvider>
      </ApiProvider>
    </BrowserRouter>
  );
}
