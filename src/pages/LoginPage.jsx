import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApi } from '../context/ApiContext';
import { loginGetApiKey } from '../user';

export function LoginPage() {
  const navigate = useNavigate();
  const { setApiKey } = useApi();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!email.trim() || !password) {
      setMessage('Email and password are required.');
      setIsError(true);
      return;
    }
    const result = await loginGetApiKey(email.trim(), password);
    if (result.success) {
      setApiKey(result.apiKey);
      setMessage('Login successful! Redirecting...');
      setIsError(false);
      setTimeout(() => navigate('/products'), 800);
    } else {
      setMessage(result.message || 'Login failed.');
      setIsError(true);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to BiteBox</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
          <button type="submit">Login</button>
        </form>
        {message && (
          <p className={`message ${isError ? 'error' : ''}`}>{message}</p>
        )}
        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
