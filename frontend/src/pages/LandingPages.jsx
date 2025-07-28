import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Smart Receipts, Smarter Shopping
          </h1>
          <p className="text-lg text-gray-600">
            Our app lets you digitize receipts, analyze prices, track spending,
            and make data-driven grocery decisions.
          </p>
          <Link
            to="/signup"
            className="inline-block px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md text-lg font-medium"
          >
            Get Started
          </Link>
        </div>

        {/* Screenshot placeholder */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <div className="w-full h-80 bg-gray-200 rounded-xl shadow-inner flex items-center justify-center text-gray-400">
            Screenshot of receipt upload UI
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">What you can do</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-blue-50 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">
              Scan & Store Receipts
            </h3>
            <p className="text-sm text-gray-600">
              Take a photo or upload your receipt to extract product data and
              store it securely.
            </p>
            <div className="mt-4 w-full h-40 bg-gray-200 rounded flex items-center justify-center text-gray-400">
              Screenshot placeholder
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">
              Track & Compare Prices
            </h3>
            <p className="text-sm text-gray-600">
              View average market prices, see your savings, and discover where
              to shop smarter.
            </p>
            <div className="mt-4 w-full h-40 bg-gray-200 rounded flex items-center justify-center text-gray-400">
              Screenshot placeholder
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">Analyze Spending</h3>
            <p className="text-sm text-gray-600">
              Visualize your expenses over time, sort by category, and stay
              within budget.
            </p>
            <div className="mt-4 w-full h-40 bg-gray-200 rounded flex items-center justify-center text-gray-400">
              Screenshot placeholder
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 bg-blue-100 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to save money on every receipt?
        </h2>
        <p className="text-gray-700 mb-6">
          Join the smart shoppers who use our app to turn receipts into
          insights.
        </p>
        <Link
          to="/signup"
          className="px-8 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md text-lg font-medium"
        >
          Sign up for free
        </Link>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span>
            <Link
              to="/signin"
              className="px-5 py-1 text-white bg-blue-400 hover:bg-blue-700 rounded-full shadow-md text-lg font-medium"
            >
              Sign in
            </Link>
          </span>
        </p>
      </section>
    </div>
  );
};

export default LandingPage;
