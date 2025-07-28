import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

import BarSetting from "../../assets/icons/hamburgerMenu.png";
import accountIcon from "../../assets/icons/account.png";
import settingIcon from "../../assets/icons/settings.png";
import LogoutIcon from "../../assets/icons/logoutRed.png";

import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";

const AccountHeaderDropDown = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const goTo = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/signin");
  };

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative inline-block text-left z-50">
      {/* Dropdown trigger */}
      <button onClick={() => setIsOpen((prev) => !prev)}>
        <img
          src={BarSetting}
          alt="MainSetting"
          className="w-6 h-6 cursor-pointer hover:opacity-75"
        />
      </button>

      {/* Dropdown content */}
      {isOpen && (
        <ul className="absolute right-0 flex-col space-y-3 w-35 bg-base-100 rounded-box p-2.5 shadow-md">
          <li>
            <button
              onClick={() => goTo("/account")}
              className="flex items-center justify-between w-full gap-2"
            >
              <img
                src={accountIcon}
                alt="Account"
                className={`w-6 h-6 ${
                  isActive("/account") ? "opacity-100" : "opacity-50"
                }`}
              />
              <span
                className={
                  isActive("/account") ? "text-base-content" : "text-gray-500"
                }
              >
                Profile
              </span>
            </button>
          </li>
          <li>
            <button
              onClick={() => goTo("/settings")}
              className="flex items-center justify-between w-full gap-2"
            >
              <img
                src={settingIcon}
                alt="Settings"
                className={`w-6 h-6 ${
                  isActive("/settings") ? "opacity-100" : "opacity-50"
                }`}
              />
              <span
                className={
                  isActive("/settings") ? "text-base-content" : "text-gray-500"
                }
              >
                Settings
              </span>
            </button>
          </li>
          <li>
            <button
              onClick={() => handleLogout()}
              className="flex items-center justify-between w-full gap-2"
            >
              <img src={LogoutIcon} alt="Logout" className="w-6 h-6" />
              <span className="text-red-400">Logout</span>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};

export default AccountHeaderDropDown;
