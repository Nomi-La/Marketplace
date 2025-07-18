import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import emailIcon from '../../assets/icons/email.png';
import forgPassImage from '../../assets/images/ForgPass.png'; // Use a password-reset themed image

const ForgPass = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleReset = (e) => {
    e.preventDefault();
    // Logic to handle password reset goes here
    // e.g., call API to send password reset email
    navigate('/'); // Go back to Sign In page after submitting
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={forgPassImage} alt="Reset Password" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">Forgot Password</h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Enter your email and we’ll send you a reset link
        </p>

        <form onSubmit={handleReset} className="space-y-4">
          <div className="relative">
            <img src={emailIcon} alt="email" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-2 rounded-full font-semibold shadow-md"
          >
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Remember your password?{' '}
          <span
            className="text-blue-600 font-medium cursor-pointer"
            onClick={() => navigate('/signin')}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default ForgPass;
