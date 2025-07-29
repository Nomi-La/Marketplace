import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ReceiptHistoryList = ({ receipts = [], lastReceiptRef }) => {
  const [openReceiptId, setOpenReceiptId] = useState(null);
  const [modalImageUrl, setModalImageUrl] = useState(null);

  const navigate = useNavigate();

  const toggleOpen = (receiptID) => {
    const isCurrentlyOpen = openReceiptId === receiptID;
    const newOpenId = isCurrentlyOpen ? null : receiptID;
    setOpenReceiptId(newOpenId);
  };

  const goToDetails = (receiptId) => {
    navigate(`/receipts/${receiptId}`);
  };

  return (
    <div className="pb-16">
      <ul className="list bg-base-200 rounded-b-box shadow-md">
        {receipts.map((receipt, index) => {
          const isOpen = openReceiptId === receipt.id;

          return (
            <li
              key={receipt.id}
              className="bg-base-100 relative rounded-box border border-base-300 transition-all m-1"
              ref={index === receipts.length - 1 ? lastReceiptRef : null}
            >
              <div
                onClick={() => toggleOpen(receipt.id)}
                className={`flex justify-between items-start p-3 overflow-hidden transition-all duration-500 ease-in-out ${
                  isOpen ? "max-h-[800px] opacity-100" : ""
                }`}
              >
                {/* LEFT PART */}
                {isOpen ? (
                  <div className="text-left flex-cols space-y-2">
                    <p className="text-base-content font-bold capitalize">
                      {receipt.supermarket}
                    </p>
                    <p className="text-base-content font-semibold capitalize">
                      {receipt.supermarket_data.address}
                    </p>
                    <div className="w-1/4 max-h-40 bg-black flex justify-center items-center rounded">
                      <img
                        src={receipt.image || "/placeholder.png"}
                        alt="Receipt"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalImageUrl(receipt.image);
                        }}
                        className="max-h-40 object-contain cursor-pointer hover:opacity-80 transition"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex-cols text-left space-y-2">
                    <p className="text-base-content font-bold">
                      <span className="text-base-content font-semibold">
                        {receipt.id} <span></span>
                      </span>
                      {receipt.supermarket}{" "}
                    </p>
                  </div>
                )}
                {/* RIGHT PART */}
                {isOpen ? (
                  <div className="flex-cols text-right space-y-2">
                    <p className="text-sm text-gray-600">
                      Date: {receipt.receipt_date}
                    </p>
                    <p className="text-xl font-bold text-accent">
                      {receipt.total} CHF
                    </p>
                    <p className="font-medium">
                      Uploaded: {receipt.upload_date}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log("Navigating to:", receipt.id);
                        goToDetails(receipt.id);
                      }}
                      className="inline-block px-3 py-1 text-sm font-semibold text-white bg-primary rounded-box hover:bg-primary-focus transition"
                    >
                      View Details
                    </button>
                  </div>
                ) : (
                  <div className="flex-cols text-right space-y-2">
                    <p className="text-sm text-gray-600">
                      {receipt.receipt_date}
                    </p>
                    <p className="text-xl font-bold text-accent">
                      {receipt.total} CHF
                    </p>
                  </div>
                )}
              </div>
            </li>
          );
        })}
        {modalImageUrl && (
          <div
            className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center"
            onClick={() => setModalImageUrl(null)}
          >
            <img
              src={modalImageUrl}
              alt="Full receipt"
              className="max-h-[90vh] max-w-[90vw] rounded shadow-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setModalImageUrl(null)}
              className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-red-400"
            >
              ×
            </button>
          </div>
        )}
      </ul>
    </div>
  );
};

export default ReceiptHistoryList;
