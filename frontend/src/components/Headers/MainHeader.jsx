import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import accountIcon from "../../assets/icons/account.png";

function MainHeader({ title }) {
  const navigate = useNavigate();
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < lastScrollY) {
        setShowHeader(true); // scroll up
      } else {
        setShowHeader(false); // scroll down
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 border-b border-black bg-base-200 transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="grid grid-cols-3 items-center px-4 py-3">
        {/* Left: back button */}
        <button
          onClick={() => navigate(-1)}
          className="text-left text-sm text-primary hover:text-secondary"
        >
          &lt; Back
        </button>

        {/* Center: title */}
        <h1 className="text-center text-base font-semibold">{title}</h1>

        {/* Right: account icon */}
        <div className="flex justify-end">
          <Link to="/account">
            <img
              src={accountIcon}
              alt="Account"
              className="w-6 h-6 cursor-pointer hover:opacity-75"
            />
          </Link>
        </div>
        {/* SETTING for the dropdown */}
        {/* <Link to="/settings" className="flex flex-col items-center text-xs">
          <img
            src={settingsIcon}
            alt="Settings"
            className={`w-6 h-6 ${
              isActive("/settings") ? "opacity-100" : "opacity-50"
            }`}
          />
          <span
            className={isActive("/settings") ? "text-primary" : "text-gray-500"}
          >
            Settings
          </span>
        </Link> */}
      </div>
    </header>
  );
}

export default MainHeader;
