import { useState } from "react";

const ReceiptForm = ({ receipt = [], products }) => {
  const [modalImageUrl, setModalImageUrl] = useState(null);

  if (!receipt) return <p>No receipt found</p>;
  if (!products?.length) return <p>No products found</p>;

  const getScoreColor = (score) => {
    if (score >= 0.95) return "bg-green-500";
    if (score >= 0.80) return "bg-yellow-400";
    if (score >= 0.65) return "bg-blue-400";
    if (score >= 0.40) return "bg-orange-400";
    return "bg-red-500";
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-semibold text-center">Receipt Details</h2>

      {/* Extracted Info */}
      <div className="space-y-2 bg-white p-4 rounded shadow">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Supermarket</span>
          <span className="font-medium">{products[0]?.supermarket || "N/A"}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Receipt Date</span>
          <span className="font-medium">{receipt.receipt_date}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Total</span>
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
      <div>
        <h3 className="text-lg font-semibold mb-2">Line Items</h3>
        <table className="table w-full text-sm">
          <thead>
            <tr>
              <th className="text-left">#</th>
              <th className="text-left">Qty</th>
              <th className="text-left">Product</th>
              <th className="text-right">Price</th>
              <th className="text-center">Score</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => {
              const score = parseFloat(p.score || 0);
              const scoreColor = getScoreColor(score);

              return (
                <tr key={p.id}>
                  <td className="text-left">{String(index + 1).padStart(2, "0")}</td>
                  <td className="text-left">{Math.floor(Number(p.amount) || 1)}</td>
                  <td className="text-left">{p.product_name}</td>
                  <td className="text-right">CHF {Number(p.price).toFixed(2)}</td>
                  <td className="text-center">
                    <div
                      className={`w-4 h-4 rounded-full mx-auto ${scoreColor}`}
                      title={`Score: ${score}`}
                    />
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
  );
};

export default ReceiptForm;