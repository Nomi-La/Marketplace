import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  UserIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";

import googleIcon from "../../assets/icons/google.png";
import facebookIcon from "../../assets/icons/facebook.png";
import signInImage from "../../assets/images/SignIn.png";

import { useDispatch, useSelector } from "react-redux";

import { loginUser, resetAuthError } from "../../store/slices/authSlice";

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);

  // logic behind the authentication
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const authStatus = useSelector((state) => state.auth.status);
  const authError = useSelector((state) => state.auth.error);

  useEffect(() => {
    dispatch(resetAuthError());
  }, [dispatch]);

  const emailInputRef = useRef(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (result.meta.requestStatus === "fulfilled") {
      navigate("/home");
    }
  };

  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4 m-0">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6 mt-6">
        <div className="flex justify-center mb-4">
          <img src={signInImage} alt="Sign In" className="h-40" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Sign In
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Enter your username and password to continue
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <UserIcon
              alt="user"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              ref={emailInputRef}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <LockClosedIcon
              alt="lock"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div>
              {showPassword ? (
                <EyeSlashIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ) : (
                <EyeIcon
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-base-content"
                  onClick={() => setShowPassword(!showPassword)}
                />
              )}
            </div>
          </div>

          <div
            className="text-right text-sm text-blue-600 cursor-pointer"
            onClick={() => navigate("/forgpass")}
          >
            Forgot password?
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-2 rounded-full font-semibold shadow-md cursor-pointer"
          >
            Login
          </button>
        </form>

        {authStatus === "failed" && authError && (
          <div role="alert" className="alert alert-warning mt-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>
              {typeof authError === "string"
                ? authError
                : authError?.detail || "Login failed. Please try again."}
            </span>
          </div>
        )}

        {/* {authStatus === "succeeded" && (
          <div role="alert" className="alert alert-success mt-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 shrink-0 stroke-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Login succeeded! Redirecting...</span>
          </div>
        )} */}

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-sm text-gray-400">or continue with</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <div className="flex justify-between gap-4 mb-4">
          <button className="flex items-center justify-center gap-2 w-full border border-gray-200 py-2 rounded-full shadow-sm hover:bg-gray-50">
            <img src={googleIcon} alt="google" className="w-5 h-5" />
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 w-full border border-gray-200 py-2 rounded-full shadow-sm hover:bg-gray-50">
            <img src={facebookIcon} alt="facebook" className="w-5 h-5" />
            <span className="text-sm font-medium">Facebook</span>
          </button>
        </div>

        <p className="text-center text-sm text-gray-500">
          Haven’t any account?{" "}
          <span
            className="text-blue-600 font-medium cursor-pointer"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
