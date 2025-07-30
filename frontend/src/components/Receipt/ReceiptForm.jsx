import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/solid";

const ReceiptForm = ({ receipt = [], products, lastProductRef }) => {
  const navigate = useNavigate();
  const [modalImageUrl, setModalImageUrl] = useState(null);

  if (!receipt) return <p>No receipt found</p>;
  if (!products?.length) return <p>No products found</p>;

  return (
    <div className="pb-16">
      <div className="max-w-md mx-auto space-y-6 p-2 bg-base-200 pt-4 rounded-b-box">
        <div className="relative flex items-center justify-center w-full">
          <button onClick={() => navigate(-1)} className="absolute left-0">
            <ArrowLeftCircleIcon className="h-8 w-8" />
          </button>
          <h2 className="text-xl font-semibold text-center">Receipt Details</h2>
        </div>

        {/* Extracted Info */}
        <div className="space-y-2 bg-base-100 p-4 rounded-box shadow">
          <div className="flex justify-between text-sm">
            <span className="text-neutral">Supermarket</span>
            <span className="font-medium">{receipt.supermarket}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-neutral">Receipt Date</span>
            <span className="font-medium">{receipt.receipt_date}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-neutral">Total</span>
            <span className="font-medium">CHF {receipt.total}</span>
          </div>

          {/* Image thumbnail */}
          <div className="justify-self-center w-1/2 max-h-48 mt-4 bg-gray-200 flex justify-center items-center rounded">
            <img
              src={receipt.image || "/placeholder.png"}
              alt="Receipt"
              onClick={(e) => {
                e.stopPropagation();
                setModalImageUrl(receipt.image);
              }}
              className="max-h-48 object-contain cursor-pointer hover:opacity-80 transition"
            />
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-base-100 rounded-box shadow-md pt-2">
          <h3 className="text-lg font-semibold mb-2">Products</h3>
          <table className="table w-full text-sm">
            <thead>
              <tr>
                <th className="text-left">#</th>
                <th className="text-left">Product</th>
                <th className="text-right">Unit Price</th>
                <th className="text-center">Score</th>
              </tr>
            </thead>
            <tbody className="rounded-box">
              {/* having more info on click on the name or on the lane of the single product */}
              {products.map((p, index) => {
                const isLast = index === products.length - 1;
                const avg = Number(p.product_info?.avg_price || 0);
                const lowest = Number(p.product_info?.lowest_price || 0);
                const price = Number(p.pricing.price || 0);
                const score = avg > 0 ? price / avg : 1;

                const getScoreColor = (s) => {
                  if (s < 0.6) return "bg-green-500";
                  if (s < 0.8) return "bg-blue-400";
                  if (s <= 1.0) return "bg-yellow-400";
                  if (s <= 1.2) return "bg-orange-400";
                  return "bg-red-500";
                };

                return (
                  <tr
                    key={p.id}
                    ref={isLast ? lastProductRef : null}
                    className="rounded-box shadow-sm"
                  >
                    <td className="text-left">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="text-left relative">
                      <div className="dropdown dropdown-top  ml-2 inline-block">
                        <div
                          tabIndex={0}
                          role="button"
                          className="text-primary text-sm cursor-pointer"
                        >
                          {p.product}
                        </div>
                        <div
                          tabIndex={0}
                          className="dropdown-content z-[1] w-64 bg-base-100 border-1 border-base-200 rounded-box p-4 shadow space-y-2 text-left text-sm"
                        >
                          <p>
                            <span className="font-semibold">Total:</span> CHF{" "}
                            {parseFloat(p.pricing?.total_price || 0).toFixed(2)}{" "}
                            <span className="text-neutral">
                              ({p.pricing?.amount} pcs)
                            </span>
                          </p>
                          <p>
                            <span className="font-semibold">Discount:</span>{" "}
                            {p.pricing?.discount && p.pricing.price
                              ? `${(
                                  (p.pricing.discount /
                                    (p.pricing.price * p.pricing.amount)) *
                                  100
                                ).toFixed(1)}%`
                              : "0.0%"}
                          </p>
                          <p>
                            <span className="font-semibold">Category:</span>{" "}
                            {p.product_info?.category || "N/A"}
                          </p>
                          <p>
                            <span className="font-semibold">Updated:</span>{" "}
                            {p.product_info?.update_date || "-"}
                          </p>
                          <button
                            className="btn btn-sm btn-outline w-full"
                            onClick={() =>
                              navigate(`/products/${p.product_info.id}`)
                            }
                          >
                            View Product
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="text-right">{p.unit_price} CHF</td>
                    <td className="text-center">
                      <div className="dropdown dropdown-left dropdown-end">
                        <div
                          tabIndex={0}
                          role="button"
                          className={`w-4 h-4 rounded-full ${getScoreColor(
                            score
                          )} mx-auto`}
                        ></div>
                        <div
                          tabIndex={0}
                          className="dropdown-content z-[1] w-60 bg-base-100 border-1 border-base-200 rounded-box p-3 shadow space-y-1 text-left text-sm"
                        >
                          <p className="font-semibold">
                            📊 Score:{" "}
                            <span className="text-primary">
                              {score.toFixed(2)}
                            </span>
                          </p>
                          <p>
                            You paid:{" "}
                            <span className="font-medium">
                              CHF {p.pricing.price}
                            </span>
                          </p>
                          <p>
                            Market avg:{" "}
                            <span className="font-medium">
                              CHF {avg.toFixed(2)}
                            </span>
                          </p>
                          <p>
                            Lowest price:{" "}
                            <span className="font-medium">
                              CHF {lowest.toFixed(2)}
                            </span>
                          </p>
                          <hr className="my-1" />
                          <p className="text-gray-500 italic">
                            {score < 0.6
                              ? "Excellent deal!"
                              : score < 0.8
                                ? "Good price."
                                : score <= 1.0
                                  ? "About market average."
                                  : score <= 1.2
                                    ? "Slightly overpriced."
                                    : "Expensive!"}
                          </p>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* MODAL IMAGE */}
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
      </div>
    </div>
  );
};

export default ReceiptForm;
