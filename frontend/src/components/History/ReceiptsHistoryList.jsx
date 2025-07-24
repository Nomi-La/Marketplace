import { useState } from "react";
import { useNavigate } from "react-router-dom";

// GET one specific supermarket
import { useDispatch, useSelector } from "react-redux";
import { fetchSupermarketById } from "../../store/slices/supermarketsSlice";

const ReceiptHistoryList = ({ receipts = [] }) => {
  const [openReceiptId, setOpenReceiptId] = useState(null);
  const [modalImageUrl, setModalImageUrl] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    selectedSupermarket,
    status: supermarketStatus,
    error: supermarketError,
  } = useSelector((state) => state.supermarket);

  const toggleOpen = (receipt) => {
    const isCurrentlyOpen = openReceiptId === receipt.id;
    const newOpenId = isCurrentlyOpen ? null : receipt.id;
    setOpenReceiptId(newOpenId);

    if (!isCurrentlyOpen) {
      dispatch(fetchSupermarketById(receipt.supermarket));
      console.log("🧾 receipt.supermarket:", receipt);
    }
  };

  const goToDetails = (receiptId) => {
    navigate(`/receipts/${receiptId}`);
  };

  return (
    <>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {receipts.map((receipt) => {
          const isOpen = openReceiptId === receipt.id;

          return (
            <li
              key={receipt.id} /* receipt.receipt_id} */
              className="bg-base-100 relative border-b transition-all"
            >
              <div
                className="relative z-10 p-4 space-y-1 text-sm"
                onClick={() => toggleOpen(receipt)}
              >
                {/* Header */}

                <div className=" text-left flex justify-between items-start">
                  <div className="text-blue-800 uppercase font-bold">
                    {isOpen ? (
                      <div className="text-sm mt-2">
                        {supermarketStatus === "loading" && (
                          <span className="loading loading-dots loading-sm text-primary"></span>
                        )}
                        {supermarketStatus === "failed" && (
                          <p className="text-error">
                            ❌ Failed to load supermarket:
                            {console.log(supermarketError?.detail || supermarketError)}
                          </p>
                        )}

                        {supermarketStatus === "succeeded" &&
                          selectedSupermarket && (
                            <div>
                              <p>Supermarket: {receipt.supermarket_name}</p>
                              <p>Address: {selectedSupermarket.address}</p>
                              <p>
                                🏷️ Retail chain:{" "}
                                {selectedSupermarket.retail_chain}
                              </p>
                            </div>
                          )}
                      </div>
                    ) : (
                      <p>{receipt.supermarket_name}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      {receipt.receipt_date}
                    </p>
                    <p className="text-xl font-bold text-green-600">
                      CHF {receipt.total}{" "}
                    </p>
                  </div>
                </div>

                {/* Expanded content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "max-h-[800px] mt-4 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="flex flex-col gap-3 text-sm">
                    <div className="flex justify-between items-center">
                      <p className="font-medium">
                        <span className="font-semibold">Uploaded:</span>{" "}
                        {receipt.upload_date}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          goToDetails(receipt.id); /* receipt.receipt_id */
                        }}
                        className="inline-block px-3 py-1 text-sm font-semibold text-white bg-primary rounded hover:bg-primary-focus transition"
                      >
                        View Details
                      </button>
                    </div>

                    {/* Image + Products */}
                    <div className="flex justify-between items-start gap-4">
                      {/* Image */}
                      <div className="w-1/4 max-h-40 bg-black flex justify-center items-center rounded">
                        <img
                          src={
                            receipt.image || "/placeholder.png"
                          } /* receipt.image_url */
                          alt="Receipt"
                          onClick={(e) => {
                            e.stopPropagation();
                            setModalImageUrl(
                              receipt.image
                            ); /* receipt.image_url */
                          }}
                          className="max-h-40 object-contain cursor-pointer hover:opacity-80 transition"
                        />
                      </div>
                      {/* Top 3 products */}
                      <div className="flex flex-col items-end gap-2 font-semibold text-right w-1/2">
                        {receipt.receipt_products /* receipt.items */
                          .slice()
                          .sort(
                            (a, b) => b.price - a.price
                          ) /* we will need the implementation of logic behind the most convenients product in that moment in that list */
                          .slice(0, 3) /* unit_price */
                          .map(
                            (
                              item,
                              index /* product, without including index, cause we have the id of the receipt product */
                            ) => (
                              <div
                                key={`${item.name}-${receipt.id}`} /* product.id */
                                className="flex items-center gap-2"
                              >
                                <span>{item.name}</span> {/* product.name */}
                                <span className="text-lg">
                                  {index === 0 && "🥇"}
                                  {index === 1 && "🥈"}
                                  {index === 2 && "🥉"}
                                </span>
                              </div>
                            )
                          )}
                      </div>
                    </div>
                  </div>
                </div>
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
    </>
  );
};

export default ReceiptHistoryList;
