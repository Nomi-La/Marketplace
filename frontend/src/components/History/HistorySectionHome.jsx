import { Link } from "react-router-dom";

const HistorySection = ({ receipts = [] }) => {
  const latestReceipts = [...receipts]
    .sort((a, b) => new Date(b.parsed_date) - new Date(a.parsed_date))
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
        <li className="list-row" key={receipt.id}>
          <div className="text-left space-y-1">
            <p className="font-bold text-blue-700">
              {receipt.supermarket_data?.name || receipt.supermarket}
            </p>
            <p className="text-sm text-blue-500">
              {receipt.supermarket_data?.address || ""}
            </p>
            <p className="text-xs text-gray-500">
              Receipt date: {receipt.receipt_date}
            </p>
          </div>

          <div className="text-right flex flex-col justify-between items-end">
            <p className="text-xl font-bold text-green-600">
              CHF {parseFloat(receipt.total).toFixed(2)}
            </p>
            <p className="text-xs text-gray-400">
              Uploaded: {receipt.upload_date}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default HistorySection;
