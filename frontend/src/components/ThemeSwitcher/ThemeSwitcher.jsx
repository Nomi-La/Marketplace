import { useState, useEffect, useLayoutEffect, useRef } from "react";

export default function ThemeSwitcher() {
  const getStoredTheme = () => {
    if (typeof window !== "undefined" && window.localStorage) {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  };
  const [theme, setTheme] = useState(getStoredTheme);
  const dropdownRef = useRef(null);

  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        dropdownRef.current.classList.remove("dropdown-open");
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  const toggleDropdown = () => {
    dropdownRef.current.classList.toggle("dropdown-open");
  };

  const themes = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
  ];

  return (
    <div className="flex justify-between items-center gap-4 p-6 m-2 bg-base-100 rounded-box">
      <h3 className="text-lg font-semibold">Appearance</h3>
      <div className="dropdown relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={toggleDropdown}
          className="btn flex items-center"
        >
          {themes.find((t) => t.value === theme)?.label || "Theme"}
          <svg
            width="12px"
            height="12px"
            className="inline-block h-2 w-2 fill-current opacity-60 ml-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 2048 2048"
          >
            <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z" />
          </svg>
        </button>
        <ul className="dropdown-content bg-base-300 rounded-box z-1 w-26 p-2 shadow-2xl">
          {themes.map(({ value, label }) => (
            <li key={value}>
              <label className="btn btn-sm btn-block btn-ghost justify-start">
                <input
                  type="radio"
                  name="theme-dropdown"
                  className="theme-controller mr-2"
                  value={value}
                  checked={theme === value}
                  onChange={handleThemeChange}
                  aria-label={label}
                />
                {label}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
