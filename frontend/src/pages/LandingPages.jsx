import "../App.css";
import { Link } from "react-router-dom";
import LeftBarStatsPage from "../components/Bars/LeftSideBarStatsPage";

function LandingPage() {
  return (
    
    <div>
      <LeftBarStatsPage />
      <h2 className="text-xl font-semibold mb-4">
        Landing page for navigation
      </h2>

      <ul
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          listStyle: "none",
          padding: 0,
        }}
      >
        <li>
          <Link to="/home" className="text-primary hover:text-secondary">
            home
          </Link>
        </li>
        <li>
          <Link to="/settings" className="text-primary hover:text-secondary">
            settings
          </Link>
        </li>
        <li>
          <Link to="/account" className="text-primary hover:text-secondary">
            account
          </Link>
        </li>
        <li>
          <Link
            to="/products/of-the-moment"
            className="text-primary hover:text-secondary"
          >
            products/of-the-moment
          </Link>
        </li>
        <li>
          <Link
            to="/products/productid"
            className="text-primary hover:text-secondary"
          >
            products/productid
          </Link>
        </li>
        <li>
          <Link
            to="/receipts/history"
            className="text-primary hover:text-secondary"
          >
            receipts/history
          </Link>
        </li>
        <li>
          <Link
            to="/receipts/receiptid"
            className="text-primary hover:text-secondary"
          >
            receipts/receiptid
          </Link>
        </li>
        <li>
          <Link to="/take-photo" className="text-primary hover:text-secondary">
            take-photo
          </Link>
        </li>
        <li>
          <Link to="/upload-file" className="text-primary hover:text-secondary">
            upload-file
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default LandingPage;
