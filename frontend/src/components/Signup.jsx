import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Signup() {
  const [formData, setFormData] = useState({
    FirstName: '',
    LastName: '',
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

    const { FirstName, LastName, Email, password } = formData;

    if (!FirstName || !LastName || !Email || !password) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post(
        'http://localhost:4002/api/v1/user/signup',
        formData,
        { withCredentials: true }
      );

      console.log('Signup successful:', data);
      setSuccess(true);
      setFormData({ FirstName: '', LastName: '', Email: '', password: '' });
      navigate('/login');
    } catch (err) {
      console.error('Signup error:', err);

      if (err.response) {
        setError(
          err.response.data?.error ||
          `Signup failed: ${err.response.status} ${err.response.statusText}`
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
        <h1 className="text-center text-2xl font-semibold mb-4">Signup</h1>

        <form onSubmit={handleSubmit}>
          {/* First Name */}
          <div className="mb-4">
            <input
              className="w-full bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-blue-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              type="text"
              name="FirstName"
              placeholder="First Name"
              value={formData.FirstName}
              onChange={handleChange}
              required
              autoComplete="given-name"
            />
          </div>

          {/* Last Name */}
          <div className="mb-4">
            <input
              className="w-full bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-blue-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              type="text"
              name="LastName"
              placeholder="Last Name"
              value={formData.LastName}
              onChange={handleChange}
              required
              autoComplete="family-name"
            />
          </div>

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
              autoComplete="new-password"
            />
          </div>

          {/* Error & Success Messages */}
          {error && <span className="text-red-400 text-sm mb-2 block">{error}</span>}
          {success && (
            <span className="text-green-400 text-sm mb-2 block">
              Signup successful! You can now log in.
            </span>
          )}

          {/* Terms and Conditions */}
          <p className="text-xs mb-4 leading-relaxed">
            By creating an account or logging in, you agree to DeepLensAi’s{' '}
            <a
              href="https://deeplensai.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-300"
            >
              Terms of Use
            </a>{' '}
            and{' '}
            <a
              href="https://deeplensai.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-300"
            >
              Privacy Policy
            </a>.
          </p>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md transition duration-200 ${
              loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {loading ? 'Signing up...' : 'Signup'}
          </button>
        </form>

        {/* Navigation Links */}
        <div className="mt-4 text-sm text-center">
          <span>Already Registered? </span>
          <Link to="/login" className="text-blue-300 underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}