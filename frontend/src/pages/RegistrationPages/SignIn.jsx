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

import { useDispatch } from "react-redux";
import { loginUser } from "../../store/slices/authSlice";

const SignIn = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // logic behind the authentication
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const emailInputRef = useRef(null);

  const dispatch = useDispatch();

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
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4 m-0">
      <div className="w-full max-w-sm bg-base-100 rounded-2xl shadow-xl p-6 mt-6">
        <div className="flex justify-center mb-4">
          <img src={signInImage} alt="Sign In" className="h-40" />
        </div>

        <h2 className="text-2xl font-bold text-center text-primary mb-1">
          Sign In
        </h2>
        <p className="text-center text-sm text-neutral mb-6">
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
              className="w-full pl-10 pr-4 py-2 border border-neutral rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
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

          <div
            className="text-right text-sm text-primary cursor-pointer"
            onClick={() => navigate("/forgpass")}
          >
            Forgot password?
          </div>

          <button
            type="submit"
            className="btn w-full bg-primary text-primary-content py-2 rounded-full font-semibold shadow-md cursor-pointer"
          >
            Login
          </button>
        </form>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-neutral" />
          <span className="mx-2 text-sm text-neutral">or continue with</span>
          <hr className="flex-grow border-neutral" />
        </div>

        <div className="flex justify-between gap-4 mb-4">
          <button className="flex items-center justify-center gap-2 w-full border border-neutral py-2 rounded-full shadow-sm hover:bg-gray-50">
            <img src={googleIcon} alt="google" className="w-5 h-5" />
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 w-full border border-neutral py-2 rounded-full shadow-sm hover:bg-gray-50">
            <img src={facebookIcon} alt="facebook" className="w-5 h-5" />
            <span className="text-sm font-medium">Facebook</span>
          </button>
        </div>

        <p className="text-center text-sm text-neutral">
          Haven’t any account?{" "}
          <span
            className="text-primary font-medium cursor-pointer"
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
