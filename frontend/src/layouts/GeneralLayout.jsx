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
    "/upload-file": "Upload your reciept",
    "/products/of-the-moment": "Products of the Moment",
    "/products/:productid": "product Name",
    "/receipts/history": "Receipts History",
    "/receipts/:receiptid": "Receipt ID",
  };
  const title = pageTitles[location.pathname] || "Receipt Marketplace";

  // if we want to add other pages without header or footer we will just add the path
  const hideHeaderAndFooter = [
    "/",
    "/take-photo",
    "/signin",
    "/signup",
    "/forgpass",
    "/createaccount",
    "/confirmation",
    "/resetconfirm",
    "/resetpass",
  ];
  const shouldHideHeaderFooter = hideHeaderAndFooter.includes(
    location.pathname
  );

  return (
    <div className="flex flex-col pt-8 pb-5">
      {!shouldHideHeaderFooter && <MainHeader title={title} />}
      <div className="flex-1 bg-base-100">
        <Outlet />
      </div>
      {!shouldHideHeaderFooter && <MainFooter />}
    </div>
  );
}
