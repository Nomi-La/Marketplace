import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import accountIcon from "../../assets/icons/account.png";

function MainHeader({ title }) {
  const navigate = useNavigate();

  return (
    
    <header className="w-full flex items-center bg-base-300 justify-between px-6 py-4 border-b border-black">
      {/* Back Button */}

      <button
        className="text-sm text-primary hover:text-secondary"
        onClick={() => navigate(-1)}
      >
        &lt; Back
      </button>

      {/* Title */}
      <h1 className="w-1/3 text-center text-base font-semibold">{title}</h1>

      {/* Account Icon */}

      <Link to="/account">
        <img
          src={accountIcon}
          alt="Account"
          className="inline-block w-6 h-6 cursor-pointer hover:opacity-75"
        />
      </Link>
    </header>
  );
}

export default MainHeader;
