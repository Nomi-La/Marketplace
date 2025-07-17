import { Outlet } from "react-router";


// components
import MainHeader from "../components/Headers/MainHeader";
import MainFooter from "../components/Footers/MainFooter";

// hooks
import { useLocation } from "react-router-dom";

export default function GeneralLayout() {

// Location Functionality to make the title dynamic
const location = useLocation();
const pageTitles = {
  "/": "Landing Page",
  "/home": "Home",
  "/settings": "Settings",
  "/account": "Account",
  "/take-photo" : "Scan your receipt",
  "/upload-file": "Upload your reciept",
  "/products/of-the-moment": "Products of the Moment",
  "/products/:productid": "product Name",
  "/receipts/history": "Receipts History",
  "/receipts/:receiptid": "Receipt ID",
};
const title = pageTitles[location.pathname] || "Receipt Marketplace";

  return (
    <div className="bg-base-300">
      <MainHeader title={title} />
      <Outlet />
      <MainFooter />
    </div>
  );
}
