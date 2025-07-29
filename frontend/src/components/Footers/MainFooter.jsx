import { Link, useLocation } from "react-router-dom";

// Icons
import { HomeIcon } from "@heroicons/react/24/outline";
import { DocumentArrowUpIcon as UploadIcon } from "@heroicons/react/24/outline";
import { ChartBarIcon as ProductsRankIcon } from "@heroicons/react/24/outline";
import { CameraIcon } from "@heroicons/react/24/outline";

import historyIcon from "../../assets/icons/history.png";

function MainFooter() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-secondary border-t border-base-300 flex justify-around items-center h-16 z-50">
      {/* Home */}
      <Link to="/home" className="flex flex-col items-center text-xs">
        <HomeIcon
          alt="Home"
          className={`w-6 h-6 ${isActive("/home") ? "opacity-100" : "opacity-50"}`}
        />
        <span
          className={isActive("/home") ? "text-base-content" : "text-gray-500"}
        >
          Home
        </span>
      </Link>

      {/* Stats */}
      {/* Need to figure out how to make it take the right path so the isActive will always works
      in every page nested. */}
      <Link
        to="/products/of-the-moment"
        className="flex flex-col items-center text-xs"
      >
        <ProductsRankIcon
          alt="Product-of-the-moment"
          className={`w-6 h-6 ${isActive("/products/of-the-moment") ? "opacity-100" : "opacity-50"}`}
        />
        <span
          className={
            isActive("/products/of-the-moment")
              ? "text-base-content"
              : "text-gray-500"
          }
        >
          Products
        </span>
      </Link>

      {/* Camera (floating) */}
      <Link to="/take-photo" className="relative -mt-6">
        <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center border border-base-200 shadow-md">
          <CameraIcon alt="Scan" className="w-6 h-6" />
        </div>
      </Link>

      {/* HistorySection (Receipts) */}
      <Link
        to="/receipts/history"
        className="flex flex-col items-center text-xs"
      >
        <img
          src={historyIcon}
          alt="Receipts-history"
          className={`w-6 h-6 ${isActive("/receipts/history") ? "opacity-100" : "opacity-50"}`}
        />
        <span
          className={
            isActive("/receipts/history")
              ? "text-base-content"
              : "text-gray-500"
          }
        >
          Receipts
        </span>
      </Link>

      {/* Upload */}
      <Link to="/upload-file" className="flex flex-col items-center text-xs">
        <UploadIcon
          alt="Upload"
          className={`w-6 h-6 ${isActive("/upload-file") ? "opacity-100" : "opacity-50"}`}
        />
        <span
          className={
            isActive("/upload-file") ? "text-base-content" : "text-gray-500"
          }
        >
          Upload
        </span>
      </Link>
    </footer>
  );
}

export default MainFooter;
