import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import emailIcon from "../../assets/icons/email.png";
import signUpImage from "../../assets/images/SignUp.png";

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const emailInputRef = useRef(null);

  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

  const handleSignUp = (e) => {
    e.preventDefault();

    // Navigate to confirmation page and pass email via state
    navigate("/confirmation", { state: { email } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#d3dce6] p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={signUpImage} alt="Sign Up" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Sign Up
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Use proper information to continue
        </p>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="relative">
            <img
              src={emailIcon}
              alt="email"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2"
            />
            <input
              ref={emailInputRef}
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <p className="text-xs text-center text-gray-500">
            By signing up, you agree to our{" "}
            <span className="text-blue-600 underline cursor-pointer">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="text-blue-600 underline cursor-pointer">
              Privacy Policy
            </span>
            .
          </p>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-2 rounded-full font-semibold shadow-md"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span
            className="text-blue-600 font-medium cursor-pointer"
            onClick={() => navigate("/signin")}
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
