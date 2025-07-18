import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ReceiptHistoryList = ({ receipts }) => {
  const [openReceiptId, setOpenReceiptId] = useState(null);
  const navigate = useNavigate();

  const toggleOpen = (receiptId) => {
    setOpenReceiptId((prevId) => (prevId === receiptId ? null : receiptId));
  };

  const goToDetails = (receiptId) => {
    navigate(`/receipts/${receiptId}`);
  };

  return (
    <ul className="list bg-base-100 rounded-box shadow-md">
      {receipts.map((receipt) => {
        const isOpen = openReceiptId === receipt.receipt_id;

        return (
          <li
            key={receipt.receipt_id}
            onClick={() => toggleOpen(receipt.receipt_id)}
            className={`relative border-b transition-all duration-300 overflow-hidden p-4`}
          >
            {/* left section info */}
            <div className="text-left flex justify-between items-start cursor-pointer">
              <div>
                <div className="text-base-300 font-semibold">
                  {receipt.receipt_id}
                </div>
                <div className="text-base-content uppercase font-semibold">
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
            </div>

            {/* Expandable content */}
            <div
              className={`text-left overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
              } text-sm text-gray-700 space-y-1 pr-2`}
              onClick={(e) => e.stopPropagation()}
            >
              <p>
                <span className="font-semibold">Payment Method:</span>{" "}
                {receipt.payment.method}
              </p>
              <p>
                <span className="font-semibold">VAT:</span> CHF{" "}
                {(receipt.payment.total_vat ?? 0).toFixed(2)}
              </p>
              <p>
                <span className="font-semibold">Items count:</span>{" "}
                {receipt.items?.length ?? 0}
              </p>
            </div>

            {/* View Details Button */}
            {isOpen && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToDetails(receipt.receipt_id);
                }}
                className="absolute bottom-4 right-4 text-sm px-4 py-1.5 bg-primary text-white rounded hover:bg-primary-focus transition"
              >
                View Details
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ReceiptHistoryList;