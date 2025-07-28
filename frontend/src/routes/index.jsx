import { BrowserRouter, Route, Routes } from "react-router-dom";

// Layouts
import GeneralLayout from "../layouts/GeneralLayout.jsx";
import PublicLayout from "../layouts/PublicLayout.jsx";

import ProtectedRoutes from "./ProtectedRoutes";

// Main Pages
import NotFound from "../pages/NotFound";
import LandingPage from "../pages/LandingPages.jsx";

import Home from "../pages/LoggedInPages/Home.jsx";
import Settings from "../pages/LoggedInPages/Settings.jsx";
import Account from "../pages/LoggedInPages/Account.jsx";
import TakePhoto from "../pages/LoggedInPages/TakeAPhoto.jsx";
import UploadFile from "../pages/LoggedInPages/UploadAFile.jsx";
import ProductsOfTheMoment from "../pages/LoggedInPages/ProdcutsOfTheMoment.jsx";
import SingleProductPage from "../pages/LoggedInPages/ProductSinglePage.jsx";
import ReceiptsHistory from "../pages/LoggedInPages/ReceiptsHistory.jsx";
import SingleReceiptPage from "../pages/LoggedInPages/ReceiptSinglePage.jsx";
import SignIn from "../pages/RegistrationPages/SignIn.jsx";
import SignUp from "../pages/RegistrationPages/SignUp.jsx";
import ForgPass from "../pages/RegistrationPages/ForgetPassword.jsx";
import CreateAccount from "../pages/RegistrationPages/CreateAcoount.jsx";
import ConfirmationPage from "../pages/RegistrationPages/ConfirmationPage.jsx";
import ResetConfirmation from "../pages/RegistrationPages/ResetConfirmation.jsx";
import ResetPassword from "../pages/RegistrationPages/ResetPassword.jsx";
import EditReceiptPage from "../pages/LoggedInPages/EditReceiptPage.jsx";
import EditProfile from "../pages/RegistrationPages/EditProfile.jsx";

const PageRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public layout routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route path="" element={<LandingPage />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="forgpass" element={<ForgPass />} />
          <Route path="createaccount" element={<CreateAccount />} />
          <Route path="confirmation" element={<ConfirmationPage />} />
          <Route path="resetconfirm" element={<ResetConfirmation />} />
          <Route path="resetpass" element={<ResetPassword />} />
          <Route path="editprofile" element={<EditProfile />} />
        </Route>

        {/* Protected routes with general layout */}
        <Route path="/" element={<GeneralLayout />}>
          <Route element={<ProtectedRoutes />}>
            <Route path="home/" element={<Home />} />
            <Route path="settings/" element={<Settings />} />
            <Route path="account/" element={<Account />} />
            <Route
              path="products/of-the-moment"
              element={<ProductsOfTheMoment />}
            />
            <Route path="products/:productId" element={<SingleProductPage />} />
            <Route path="receipts/history" element={<ReceiptsHistory />} />
            <Route path="receipts/:receiptId" element={<SingleReceiptPage />} />
            <Route path="take-photo" element={<TakePhoto />} />
            <Route path="upload-file" element={<UploadFile />} />
            <Route path="receipt/edit" element={<EditReceiptPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default PageRoutes;
