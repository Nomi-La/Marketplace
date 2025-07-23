import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import userIcon from '../../assets/icons/user.png';
import emailIcon from '../../assets/icons/email.png';
import lockIcon from '../../assets/icons/lock.png';
import eyeIcon from '../../assets/icons/eye.png';
import eyeSlashIcon from '../../assets/icons/eye-slash.png';
import signUpImage from '../../assets/images/SignUp.png';

const CreateAccount = () => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Get email from navigation state
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');

  const handleSignUp = (e) => {
    e.preventDefault();
    // Handle account creation logic here
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={signUpImage} alt="Sign Up" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">Create Account</h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Use proper information to continue
        </p>

        <form onSubmit={handleSignUp} className="space-y-4">

          <div className="relative">
            <img src={userIcon} alt="code" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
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
            <img src={userIcon} alt="user" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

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
            <img src={lockIcon} alt="lock" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            <img src={lockIcon} alt="lock" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm Password"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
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

          <p className="text-xs text-center text-gray-500">
            By signing up, you agree to our{' '}
            <span className="text-blue-600 underline cursor-pointer">Terms & Conditions</span>{' '}
            and{' '}
            <span className="text-blue-600 underline cursor-pointer">Privacy Policy</span>.
          </p>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-2 rounded-full font-semibold shadow-md"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{' '}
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

export default CreateAccount;
