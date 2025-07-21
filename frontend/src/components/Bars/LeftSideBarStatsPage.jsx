import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Icons
import prodcutsRankIcon from "../../assets/icons/ranking.png";
import historyIcon from "../../assets/icons/history.png";

const LeftBarStatsPage = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const isActive = (path) => location.pathname === path;

  return (
    <div
      className={`rounded-box bg-base-200 transition-all duration-500 ${
        isOpen ? "flex justify-center w-8 h-30 bg-transparent" : "w-1/8 min-w-[100px]"
      } flex items-center py-2`}
    >
      {!isOpen && (
        <ul className="menu gap-4">
          <Link
            to="/products/of-the-moment"
            className="flex flex-col items-center text-xs"
          >
            <img
              src={prodcutsRankIcon}
              alt="Stats"
              className={`w-5 h-5 ${
                isActive("/products/of-the-moment")
                  ? "opacity-100"
                  : "opacity-50"
              }`}
            />
            <span
              className={
                isActive("/products/of-the-moment")
                  ? "text-base-content"
                  : "text-primary"
              }
            >
              Ranks
            </span>
          </Link>

          <Link
            to="/receipts/history"
            className="flex flex-col items-center text-xs"
          >
            <img
              src={historyIcon}
              alt="Stats"
              className={`w-5 h-5 ${
                isActive("/receipts/history") ? "opacity-100" : "opacity-50"
              }`}
            />
            <span
              className={
                isActive("/products/of-the-moment")
                  ? "text-base-content"
                  : "text-primary"
              }
            >
              History
            </span>
          </Link>
        </ul>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="btn btn-sm btn-ghost text-xl"
      >
        {isOpen ? ">" : "<"}
      </button>
    </div>
  );
};

export default LeftBarStatsPage;
