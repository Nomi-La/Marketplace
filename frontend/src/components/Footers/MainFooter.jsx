import { Link, useLocation } from "react-router-dom";

// Icons
import homeIcon from "../../assets/icons/home.png";
import statsIcon from "../../assets/icons/stats.png";
import cameraIcon from "../../assets/icons/camera.png";
import uploadIcon from "../../assets/icons/upload.png";
import settingsIcon from "../../assets/icons/settings.png";

function MainFooter() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 flex justify-around items-center h-16 z-50">
      {/* Home */}
      <Link to="/home" className="flex flex-col items-center text-xs">
        <img src={homeIcon} alt="Home" className={`w-6 h-6 ${isActive("/home") ? "opacity-100" : "opacity-50"}`} />
        <span className={isActive("/home") ? "text-primary" : "text-gray-500"}>Home</span>
      </Link>

      {/* Stats */}
      {/* Need to figure out how to make it take the right path so the isActive will always works
      in every page nested. */}
      <Link to="/products/of-the-moment" className="flex flex-col items-center text-xs">
        <img src={statsIcon} alt="Stats" className={`w-6 h-6 ${isActive("/stats") ? "opacity-100" : "opacity-50"}`} />
        <span className={isActive("/stats") ? "text-primary" : "text-gray-500"}>Stats</span>
      </Link>

      {/* Camera (floating) */}
      <Link to="/take-photo" className="relative -mt-6">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border border-primary shadow-md">
          <img src={cameraIcon} alt="Scan" className="w-6 h-6" />
        </div>
      </Link>

      {/* Upload */}
      <Link to="/upload-file" className="flex flex-col items-center text-xs">
        <img src={uploadIcon} alt="Upload" className={`w-6 h-6 ${isActive("/upload-file") ? "opacity-100" : "opacity-50"}`} />
        <span className={isActive("/upload-file") ? "text-primary" : "text-gray-500"}>Upload</span>
      </Link>

      {/* Settings */}
      <Link to="/settings" className="flex flex-col items-center text-xs">
        <img src={settingsIcon} alt="Settings" className={`w-6 h-6 ${isActive("/settings") ? "opacity-100" : "opacity-50"}`} />
        <span className={isActive("/settings") ? "text-primary" : "text-gray-500"}>Settings</span>
      </Link>
    </footer>
  );
}

export default MainFooter;