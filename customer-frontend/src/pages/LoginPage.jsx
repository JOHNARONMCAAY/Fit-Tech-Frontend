import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/img/drip-n-style.jpg';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with email: ${email}`);
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleGoogleSignIn = () => {
    alert('Google Sign-In clicked (not implemented)');
  };

  return (
    <div className="flex justify-center items-center min-h-screen  from-[#fffde7] to-[#f5f5f5] px-4">
      {/* Card Container */}
      <div className="bg-white p-10 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] w-full max-w-[480px] text-center border border-gray-100">
        
        {/* Logo */}
        <div className="w-20 h-20 bg-[#ffeb3b] rounded-full flex justify-center items-center mx-auto mb-4 overflow-hidden shadow-md">
          <img
            src={logoImage}
            alt="Drip N Style Logo"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="mb-8 font-bold tracking-wide text-[2rem] text-[#ffeb3b]">
          Drip N Style
        </h1>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col text-left">
          {/* Email */}
          <label htmlFor="email" className="mb-2 font-semibold text-sm text-black">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-4 py-3 mb-5 rounded-lg border border-gray-300 text-black bg-white placeholder-gray-400
                       focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all w-full"
          />

          {/* Password */}
          <label htmlFor="password" className="mb-2 font-semibold text-sm text-black">
            Password
          </label>
          <div className="relative flex items-center mb-5">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 text-black bg-white placeholder-gray-400
                         focus:outline-none focus:ring-2 focus:ring-[#ffeb3b] focus:border-[#ffeb3b] transition-all w-full"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-600 hover:text-[#ffeb3b]"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="py-3 bg-[#ffeb3b] text-black font-semibold text-lg rounded-lg w-full mb-6
                       hover:bg-[#fbc02d] hover:shadow-[0_4px_12px_rgba(255,235,59,0.4)] transition-all"
          >
            Login
          </button>
        </form>

        {/* Google Sign-in */}
        <div className="flex flex-col items-center mt-4">
          <button
            onClick={handleGoogleSignIn}
            className="w-[55px] h-[55px] bg-white border border-gray-300 rounded-full flex justify-center items-center
                       hover:shadow-md hover:scale-105 transition-transform duration-200"
            aria-label="Continue with Google"
          >
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.t1rsr55wqbF2BJfjO81tsQHaHl?pid=Api&P=0&h=180"
              alt="Google logo"
              className="w-[28px] h-[28px]"
            />
          </button>
          <p className="text-[13px] font-medium mt-3 text-gray-700">
            Continue with Google
          </p>
        </div>

        {/* Sign up link */}
        <p className="mt-6 text-sm text-gray-800 text-center">
          Don’t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#fbc02d] hover:text-[#ffeb3b] transition-colors"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
