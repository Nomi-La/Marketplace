import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import lockIcon from '../../assets/icons/lock.png';
import emailIcon from '../../assets/icons/email.png';
import eyeIcon from '../../assets/icons/eye.png';
import eyeSlashIcon from '../../assets/icons/eye-slash.png';
import forgPassImage from '../../assets/images/ForgPass.png';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || '';

  const [email, setEmail] = useState(emailFromState);
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleResetPassword = (e) => {
    e.preventDefault();

    // Example validation (you can enhance this)
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Submit new password logic here...
    navigate('/signin'); // Redirect after successful reset
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={forgPassImage} alt="Reset Password" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">Reset Password</h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Enter the code and your new password
        </p>

        <form onSubmit={handleResetPassword} className="space-y-4">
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

          <div className="relative">
            <img src={lockIcon} alt="code" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Validation Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <img src={lockIcon} alt="password" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <img
              src={showPassword ? eyeSlashIcon : eyeIcon}
              alt="toggle"
              className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <div className="relative">
            <img src={lockIcon} alt="confirm" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <img
              src={showPassword ? eyeSlashIcon : eyeIcon}
              alt="toggle"
              className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-2 rounded-full font-semibold shadow-md"
          >
            Reset Password
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Back to{' '}
          <span
            className="text-blue-600 font-medium cursor-pointer"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </span>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
