import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import forgPassImage from "../../assets/images/ForgPass.png";
import { EnvelopeIcon as EmailIcon } from "@heroicons/react/24/outline";

const ForgPass = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleReset = (e) => {
    e.preventDefault();

    // Simulate sending validation code to email (or call your API here)

    // Navigate to reset confirmation screen
    navigate("/resetconfirm", { state: { email } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-sm bg-base-100 rounded-2xl shadow-xl p-6">
        <div className="flex justify-center mb-4">
          <img src={forgPassImage} alt="Reset Password" className="h-50" />
        </div>

        <h2 className="text-2xl font-bold text-center text-primary mb-1">
          Forgot Password
        </h2>
        <p className="text-center text-sm text-neutral mb-6">
          Enter your email and we’ll send you a reset link
        </p>

        <form onSubmit={handleReset} className="space-y-4">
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

          <button
            type="submit"
            className="w-full bg-primary text-primary-content py-2 rounded-full font-semibold shadow-md"
          >
            Send Validation Code
          </button>
        </form>

        <p className="text-center text-sm text-neutral mt-4">
          Remember your password?{" "}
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

export default ForgPass;
