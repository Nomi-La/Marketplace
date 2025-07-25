const ReceiptForm = ({ receipt, products }) => {
  if (!receipt) {
    return <p>Loading receipt data...</p>;
  }
  console.log(receipt.receipt_products)

  return (
    <div>
      <h2>Receipt of {receipt.receipt_date}</h2>
      <p>Uploaded {receipt.upload_date}</p>
      <p>Retail chain: {receipt.supermarkets.retail_chain}</p>
      <div>
        <h3>Products</h3>
        {products.map(prod => (
          <div>{prod.name}</div>
        ))}
      </div>
    </div>
  );
};
export default ReceiptForm;
import React from "react";

const ReceiptSinglePage = ({ receipt }) => {
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      {/* === Extracted Fields Section === */}
      <section className="mb-6">
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <Field label="Merchant name" value={receipt.supermarkets.name} />
          <Field label="Merchant address" value={receipt.supermarkets.address} />
          <Field label="Total amount" value={`${receipt.total} CHF`} />
          <Field label="Date" value={receipt.receipt_date} />
          <Field label="Upload date" value={receipt.upload_date} />
          <Field label="Currency" value="CHF" />
        </div>
      </section>

      {/* === Line Items Section === */}
      <section>
        <h2 className="text-lg font-bold mb-2">LINE ITEMS</h2>
        <table className="w-full text-sm border border-gray-300 rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">#</th>
              <th className="p-2 text-left">Qty</th>
              <th className="p-2 text-left">Product name</th>
              <th className="p-2 text-left">Price</th>
              <th className="p-2 text-left">Score</th>
            </tr>
          </thead>
          <tbody>
            {receipt.receipt_products.map((product, index) => (
              <tr key={index} className="border-t">
                <td className="p-2">{String(index + 1).padStart(2, "0")}</td>
                <td className="p-2">{product.amount || 1}</td>
                <td className="p-2">{product.name}</td>
                <td className="p-2">{product.price.toFixed(2)}</td>
                <td className="p-2">
                  <span
                    className={`inline-block w-4 h-4 rounded-full ${
                      getColorForScore(product.score)
                    }`}
                  ></span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

// === Single field renderer ===
const Field = ({ label, value }) => (
  <div className="flex justify-between border-b py-1">
    <span className="font-medium">{label}</span>
    <span className="text-gray-700">{value}</span>
  </div>
);

// === Dummy function to return score color ===
const getColorForScore = (score) => {
  if (score >= 0.9) return "bg-green-400";
  if (score >= 0.75) return "bg-yellow-400";
  if (score >= 0.5) return "bg-orange-400";
  return "bg-red-400";
};

export default ReceiptSinglePage;