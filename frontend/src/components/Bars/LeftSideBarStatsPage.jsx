import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Icons
import prodcutsRankIcon from "../../assets/icons/ranking.png"
import historyIcon from "../../assets/icons/history.png"

const LeftBarStatsPage = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const isActive = (path) => location.pathname === path;

  return (
    <ul className="menu bg-base-200 rounded-box gap-3">

      <Link
        to="/products/of-the-moment"
        className="flex flex-col items-center text-xs"
      >
        <img
          src={prodcutsRankIcon}
          alt="Stats"
          className={`w-5 h-5 ${
            isActive("/stats") ? "opacity-100" : "opacity-50"
          }`}
        />
        <span className={isActive("/stats") ? "text-primary" : "text-gray-500"}>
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
            isActive("/stats") ? "opacity-100" : "opacity-50"
          }`}
        />
        <span className={isActive("/stats") ? "text-primary" : "text-gray-500"}>
          History
        </span>
      </Link>

    </ul>
  );
};

export default LeftBarStatsPage;
