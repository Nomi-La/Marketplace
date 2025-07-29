import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

import { Bars3Icon as BarSetting } from "@heroicons/react/24/outline";
import { UserCircleIcon as AccountIcon } from "@heroicons/react/24/outline";
import { Cog6ToothIcon as SettingsIcon } from "@heroicons/react/24/outline";
import { ArrowRightEndOnRectangleIcon as LogoutIcon } from "@heroicons/react/24/outline";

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
    navigate("/");
  };

  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative inline-block text-left z-50">
      {/* Dropdown trigger */}
      <button onClick={() => setIsOpen((prev) => !prev)}>
        <BarSetting
          alt="MainSetting"
          className="w-8 h-8 cursor-pointer hover:opacity-75 text-primary "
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
              <AccountIcon
                alt="Account"
                className={`w-6 h-6 text-secondary ${
                  isActive("/account") ? "opacity-100" : "opacity-50"
                }`}
              />
              <span
                className={
                  isActive("/account") ? "text-base-content" : "text-secondary"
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
              <SettingsIcon
                alt="Settings"
                className={`w-6 h-6 text-secondary ${
                  isActive("/settings") ? "opacity-100" : "opacity-50"
                }`}
              />
              <span
                className={
                  isActive("/settings") ? "text-base-content" : "text-secondary"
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
              <LogoutIcon alt="Logout" className="w-6 h-6 text-red-400" />
              <span className="text-red-400">Logout</span>
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};

export default AccountHeaderDropDown;
