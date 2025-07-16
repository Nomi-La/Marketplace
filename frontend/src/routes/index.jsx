import { BrowserRouter, Route, Routes } from "react-router-dom";

// Layouts
import GeneralLayout from "../layouts/GeneralLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";

/* import ProtectedRoutes from "./ProtectedRoutes"; */

// Main Pages
import NotFound from "../pages/NotFound";
import LandingPage from "../pages/LandingPages.jsx";

const PageRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<GeneralLayout />}>
          <Route path="" element={<LandingPage />} />
        </Route>

        <Route path="/auth" element={<AuthLayout/>}>

        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default PageRoutes;
