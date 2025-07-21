import { Link } from "react-router-dom";

const HistorySection = ({ receipts }) => {
  const latestReceipts = [...receipts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <ul className="list bg-base-100 rounded-box shadow-md">
      <li className="p-4 pb-2 text-left tracking-wide">
        <Link
          to="/receipts/history"
          className="text-left-base-content uppercase font-semibold"
        >
          History
        </Link>
      </li>
      {latestReceipts.map((receipt) => (
        <li className="list-row" key={receipt.receipt_id}>
          <div className="text-left">
            <div>{receipt.receipt_id}</div>
            <div className="uppercase font-semibold opacity-60">
              {receipt.store.name}
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">
              {new Date(receipt.date).toLocaleDateString()}
            </p>
            <p className="text-xl font-bold text-green-600">
              CHF {receipt.payment.total_ttc.toFixed(2)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
// inspired by List (second column grows - default) - ListComponent DaisyUI
export default HistorySection;
// fixed header
// link in the home history
