import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AccountHeaderDropDown from "../DropDowns/AccountHeaderDropDown";

import { ArrowLeftCircleIcon as BackIcon } from "@heroicons/react/24/outline";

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
      className={`fixed top-0 left-0 right-0 w-full z-50 bg-base-300 shadow-md transition-transform duration-300 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      } h-14`}
    >
      <div className="grid grid-cols-3 items-center px-4 h-full">
        {/* Left: back button */}
        <button
          onClick={() => navigate(-1)}
          className="text-left text-sm text-primary hover:text-secondary"
        >
          <BackIcon alt="back Icon" className="w-8 h-8" />
        </button>

        {/* Center: title */}
        <h1 className="mx-2 text-[clamp(1rem,4vw,1.25rem)] leading-tight text-center text-primary font-semibold">
          {title}
        </h1>

        {/* Right: account icon */}
        <div className="flex justify-end">
          <AccountHeaderDropDown />
        </div>
      </div>
    </header>
  );
}

export default MainHeader;
