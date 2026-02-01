import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../user';

export function RegisterPage() {
  const navigate = useNavigate();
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
    const result = await registerUser(email.trim(), password);
    if (result.success) {
      setMessage('Registration successful! Redirecting to login...');
      setIsError(false);
      setTimeout(() => navigate('/login'), 1500);
    } else {
      setMessage(result.message || 'Registration failed.');
      setIsError(true);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="auth-subtitle">Create your BiteBox account</p>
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
            autoComplete="new-password"
          />
          <button type="submit">Register</button>
        </form>
        {message && (
          <p className={`message ${isError ? 'error' : ''}`}>{message}</p>
        )}
        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
