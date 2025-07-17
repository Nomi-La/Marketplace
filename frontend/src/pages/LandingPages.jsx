import "../App.css";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <>
      <div>
        <h2>Landingpage, used for navigate to the other pages</h2>
        <ul style={{ display: "flex", gap: "1rem", listStyle: "none", padding: 0 }}>
          <li>
            <button onClick={() => navigate("/home")}>home</button>
          </li>
          <li>
            <button onClick={() => navigate("/settings")}>settings</button>
          </li>
          <li>
            <button onClick={() => navigate("/account")}>account</button>
          </li>
          <li>
            <button onClick={() => navigate("/products/of-the-moment")}>
              products/of-the-moment
            </button>
          </li>
          <li>
            <button onClick={() => navigate("/products/productid")}>
              products/productid
            </button>
          </li>
          <li>
            <button onClick={() => navigate("/receipts/history")}>
              receipts/history
            </button>
          </li>
          <li>
            <button onClick={() => navigate("/receipts/receiptid")}>
              receipts/receiptid
            </button>
          </li>
          <li>
            <button onClick={() => navigate("take-photo")}>
              take-photo
            </button>
          </li>
          <li>
            <button onClick={() => navigate("upload-file")}>
              upload-file
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}

export default LandingPage;
