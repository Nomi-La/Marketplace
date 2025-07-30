import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  UserIcon,
  LockClosedIcon as LockIcon,
  EyeIcon,
  EyeSlashIcon,
  EnvelopeIcon as EmailIcon,
} from "@heroicons/react/24/outline";

import emailIcon from "../../assets/icons/email.png";
import lockIcon from "../../assets/icons/lock.png";
import eyeIcon from "../../assets/icons/eye.png";
import eyeSlashIcon from "../../assets/icons/eye-slash.png";
import signUpImage from "../../assets/images/SignUp.png";

const CreateAccount = () => {
  const navigate = useNavigate();
  const location = useLocation(); // ✅ Get email from navigation state
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // Handle account creation logic here
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-sm bg-base-100 rounded-box shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={signUpImage} alt="Sign Up" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-primary mb-1">
          Create Account
        </h2>
        <p className="text-center text-sm text-neutral mb-6">
          Use proper information to continue
        </p>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative">
            <UserIcon
              alt="code"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Validation Code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <UserIcon
              alt="user"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <EmailIcon
              alt="email"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <LockIcon
              alt="lock"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div>
              {showPassword ? (
                <EyeIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ) : (
                <EyeSlashIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
            </div>
          </div>

          <div className="relative">
            <LockIcon
              alt="lock"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div>
              {showPassword ? (
                <EyeIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ) : (
                <EyeSlashIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
            </div>
          </div>

          <p className="text-xs text-center text-neutral">
            By signing up, you agree to our{" "}
            <span className="text-primary underline cursor-pointer">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="text-primary underline cursor-pointer">
              Privacy Policy
            </span>
            .
          </p>

          <button
            type="submit"
            className="btn w-full bg-primary text-primary-content py-2 rounded-full font-semibold shadow-md"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-neutral mt-4">
          Already have an account?{" "}
          <span
            className="text-primary font-medium cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default CreateAccount;
