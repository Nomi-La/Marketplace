import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckIcon } from "@heroicons/react/24/outline";

const ConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "your email";

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
      <div className="w-full max-w-sm bg-base-100 rounded-2xl shadow-xl p-6 text-center">
        <h2 className="text-lg font-bold mb-4">Congratulations!</h2>
        <p className="text-neutral mb-6">
          We have sent a confirmation code to your email{" "}
          <strong>{email}</strong>
        </p>
        <div className="w-16 h-16 mx-auto mb-6 border-2 border-accent rounded-full flex items-center justify-center">
          <CheckIcon className="w-8 h-8 text-accent" />
        </div>
        <button
          className="btn w-full border py-2 rounded-full bg-primary text-primary-content"
          onClick={() => navigate("/createaccount", { state: { email } })}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default ConfirmationPage;
