import { useNavigate } from "react-router-dom";

function MainHeader({ title = "Title Test" }) {
  const navigate = useNavigate();

  return (
    <header className="w-full flex items-center justify-between px-4 py-2 bg-white border-b border-gray-300 shadow-sm">
      <div className="w-1/3">
        <button
          className="text-sm text-blue-600 hover:underline"
          onClick={() => navigate(-1)}
        >
          &lt; Back
        </button>
      </div>

      <h1 className="w-1/3 text-center text-base font-semibold">{title}</h1>

      <div className="w-1/3 text-right text-xl text-gray-600">Account</div>
    </header>
  );
}

export default MainHeader;
