import { Link } from "react-router";
import logoLight from "../assets/images/logo-light.svg";
import logoDark from "../assets/images/logo-dark.svg";

const LandingPage = () => {
  const theme = localStorage.getItem("theme") || "light";
  const logoSrc = theme === "dark" ? logoDark : logoLight;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-base-200 px-6 py-10 flex flex-col items-center justify-between space-y-10">
        <div className="flex-cols bg-base-100 rounded-box p-4 space-y-6">
          <img
            src={logoSrc}
            alt="Receipt Marketplace Logo"
            className="w-full m-0"
          />
          <p className="text-lg text-base-content">
            Our app lets you digitize receipts, analyze prices, track spending,
            and make data-driven grocery decisions.
          </p>
          <Link
            to="/signup"
            className="btn text-primary-content bg-primary hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>

        {/* Screenshot placeholder */}
        <div className="w-full h-90 px-2 rounded-xl flex items-center justify-center text-gray-400">
          <img
            className="w-40 h-80"
            src="/screenshots-for-landing-page/home.png"
            alt="homepage"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-base-100 py-10 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">What you can do</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-base-200 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">
              Scan & Store Receipts
            </h3>
            <p className="text-sm text-neutral">
              Take a photo or upload your receipt to extract product data and
              store it securely.
            </p>
            <div className="mt-4 w-full h-90 px-2 rounded flex items-center justify-center text-gray-400">
              <img
                className="w-50 h-80"
                src="/screenshots-for-landing-page/scanning_receipt2.png"
                alt="scanning_receipt"
              />
              <img
                className="w-50 h-80"
                src="/screenshots-for-landing-page/edit_receipt_page.png"
                alt="edit_receipt_page"
              />
            </div>
          </div>

          <div className="bg-base-200 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">
              Track & Compare Prices
            </h3>
            <p className="text-sm text-neutral">
              View average market prices, see your savings, and discover where
              to shop smarter.
            </p>
            <div className="mt-4 w-full h-90 px-2 rounded flex items-center justify-center text-gray-400">
              <img
                className="w-40 h-80"
                src="/screenshots-for-landing-page/single_page_product.png"
                alt="single_product_page"
              />
            </div>
          </div>

          <div className="bg-base-200 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">Analyze Spending</h3>
            <p className="text-sm text-neutral">
              Visualize your expenses over time, sort by category, and stay
              within budget.
            </p>
            <div className="mt-4 w-full h-90 px-2 rounded flex items-center justify-center text-gray-400">
              <img
                className="w-40 h-80"
                src="/screenshots-for-landing-page/single_receipt_page.png"
                alt="single_receipt_page"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="flex-cols space-y-10 py-10 px-6 bg-base-200 text-center">
        <div className="bg-base-100 p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">
            Ready to save money on every receipt?
          </h2>
          <p className="text-neutral mb-6">
            Join the smart shoppers who use our app to turn receipts into
            insights.
          </p>
          <Link
            to="/signup"
            className="btn text-primary-content bg-primary hover:bg-info"
          >
            Sign up for free
          </Link>
          <p className="text-center text-sm text-neutral mt-4">
            Already have an account? <br />
            <div className="mt-3">
              <Link
                to="/signin"
                className="btn text-primary-content bg-primary hover:bg-info"
              >
                Sign in
              </Link>
            </div>
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
