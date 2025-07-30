import { Link } from "react-router-dom";

const HistorySection = ({ receipts = [] }) => {
  const latestReceipts = [...receipts]
    .sort((a, b) => new Date(b.parsed_date) - new Date(a.parsed_date))
    .slice(0, 3);

  return (
    <div className="bg-base-200 rounded-box m-0 py-6">
      {/* Section header */}
      <fieldset className="my-4  bg-base-200 border-none p-0">
        <legend className="text-lg font-semibold text-base-content px-2">
          <Link to="/receipts/history" className="hover:underline">
            History
          </Link>
        </legend>
      </fieldset>

      {/* List of cards */}
      <ul className="space-y-4 list-none m-0 p-2">
        {latestReceipts.map((r) => (
          <li
            key={r.id}
            className="card bg-base-100 shadow-md border border-base-300"
          >
            <div className="card-body p-4 flex items-start">
              {/* Left: name, address, date */}
              <div className="space-y-1">
                <p className="card-title text-sm text-base-content uppercase">
                  {r.supermarket_data?.name || r.supermarket}
                </p>
                <p className="card-subtitle opacity-80 capitalize">
                  {r.supermarket_data?.address || ""}
                </p>
                <p className="text-xs text-left text-base-content">
                  Receipt date: {r.receipt_date}
                </p>
              </div>

              {/* Right: total + upload info */}
              <div className="ml-auto flex flex-col items-end justify-start text-right">
                <div className="text-xl font-bold text-green-600">
                  {parseFloat(r.total).toFixed(2)} CHF
                </div>
                <p className="text-xs text-accent-content opacity-70">
                  Uploaded: {r.upload_date}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistorySection;
