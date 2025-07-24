import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const ResetConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 text-center">
        <h2 className="text-lg font-bold mb-4">check your inbox</h2>
        <p className="text-gray-600 mb-6">
          We’ve sent a password reset<br />
          code to your email <strong>{email}</strong>
        </p>
        <div className="w-16 h-16 mx-auto mb-6 border-2 border-gray-300 rounded-full flex items-center justify-center">
          <span className="text-3xl text-green-600">✔</span>
        </div>
        <button
          className="w-full border py-2 rounded-full bg-blue-600 text-white"
          onClick={() => navigate('/resetpass', { state: { email } })}
        >
          continue
        </button>
      </div>
    </div>
  );
};

export default ResetConfirmation;
