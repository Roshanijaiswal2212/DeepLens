import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [formData, setFormData] = useState({
    Email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    const { Email, password } = formData;

    if (!Email || !password) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post(
        'http://localhost:4002/api/v1/user/login',
        formData,
        { withCredentials: true }
      );

      console.log('Login successful:', data);

      // Save token and user info to localStorage
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userInfo', JSON.stringify(data.user));

      setSuccess(true);
      setFormData({ Email: '', password: '' });

      // Redirect to home page
      navigate('/');
    } catch (err) {
      console.error('Login error:', err);

      if (err.response) {
        setError(
          err.response.data?.error ||
          `Login failed: ${err.response.status} ${err.response.statusText}`
        );
      } else if (err.request) {
        setError('No response from server. Please check your backend.');
      } else {
        setError(`Unexpected error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#191946] px-4">
      <div className="bg-[#14367e] text-white w-full max-w-md rounded-2xl p-6 shadow-lg">
        <h1 className="text-center text-2xl font-semibold mb-4">Login</h1>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-4">
            <input
              className="w-full bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-blue-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              type="email"
              name="Email"
              placeholder="Email"
              value={formData.Email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <input
              className="w-full bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-blue-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          {/* Error & Success Messages */}
          {error && <span className="text-red-400 text-sm mb-2 block">{error}</span>}
          {success && (
            <span className="text-green-400 text-sm mb-2 block">
              Login successful! Redirecting...
            </span>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md transition duration-200 ${
              loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Navigation Links */}
        <div className="mt-4 text-sm text-center">
          <span>Don't have an account? </span>
          <Link to="/signup" className="text-blue-300 underline">
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}