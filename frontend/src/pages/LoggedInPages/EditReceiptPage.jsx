import { useLocation } from "react-router-dom";
import { useState } from "react";
import { X } from "lucide-react";

const categories = [
  "Fruits & vegetables",
  "Meat & fish",
  "Dairy, eggs & fresh convenience food",
  "Bread, pastries & breakfast",
  "Pasta, condiments & canned food",
  "Snacks & sweets",
  "Frozen food",
  "Drinks, coffee & tea",
  "Wine, beer & spirits",
  "Drugstore & cosmetics",
  "Laundry & cleaning",
  "Baby & kids",
  "Pets",
  "Household & living",
  "Clothing & accessories",
];

const EditReceiptPage = () => {
  const { state } = useLocation();
  const [receipt, setReceipt] = useState(
    state?.receiptData || { products: [] }
  );
  const [confirmed, setConfirmed] = useState(false);

  const updateGeneral = (field, value) => {
    setReceipt((prev) => ({ ...prev, [field]: value }));
  };

  const updateSupermarket = (field, value) => {
    setReceipt((prev) => ({
      ...prev,
      supermarket: {
        ...prev.supermarket,
        [field]: value,
      },
    }));
  };

  const updateProduct = (index, field, value) => {
    const updated = [...receipt.products];
    updated[index][field] = value;
    setReceipt((prev) => ({ ...prev, products: updated }));
  };

  const addProduct = () => {
    setReceipt((prev) => ({
      ...prev,
      products: [
        ...prev.products,
        {
          name: "",
          category: null,
          amount: 1,
          price: 0,
          discount: 0,
          total_price: 0,
          date: prev.receipt_date,
          confidence_score: 1,
          remark: null,
        },
      ],
    }));
  };

  const handleSubmit = async () => {
    try {
      console.log("Submitting receipt:", receipt);

      // You can continue saving the receipt here if needed
      // await fetch("/api/save-receipt", { method: "POST", body: JSON.stringify(receipt) });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = (index) => {
    const updated = [...receipt.products];
    updated.splice(index, 1);
    setReceipt((prev) => ({ ...prev, products: updated }));
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-semibold">Confirm Receipt</h2>

      {/* General Info */}
      <div className="space-y-2 bg-white p-4 rounded shadow">
        <div>
          <label className="label text-sm text-gray-600">Retail Chain</label>
          <div className="text-base font-medium">
            {receipt.supermarket?.retail_chain?.name || "Unknown"}
          </div>
        </div>

        <div>
          <label className="label text-sm">Supermarket Name</label>
          <input
            className="input input-bordered w-full"
            value={receipt.supermarket?.name || ""}
            onChange={(e) => updateSupermarket("name", e.target.value)}
          />
        </div>

        <div>
          <label className="label text-sm">Receipt Date</label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={receipt.receipt_date}
            onChange={(e) => updateGeneral("receipt_date", e.target.value)}
          />
        </div>

        <div>
          <label className="label text-sm">Total</label>
          <input
            type="number"
            step="0.01"
            className="input input-bordered w-full"
            value={receipt.total}
            onChange={(e) => updateGeneral("total", parseFloat(e.target.value))}
          />
        </div>
      </div>

      {/* Products */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Products</h3>
        {receipt.products.map((product, i) => (
          <div
            key={i}
            className="relative bg-white p-3 rounded shadow space-y-2 mb-4"
          >
            <button
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
              onClick={() => deleteProduct(i)}
              aria-label="Delete Product"
            >
              <X size={25} />
            </button>
            <div>
              <label className="label text-sm text-gray-600">
                Product Name
              </label>
              <input
                className="input input-bordered w-full"
                value={product.name || ""}
                onChange={(e) => updateProduct(i, "name", e.target.value)}
              />
            </div>

            <div>
              <label className="label text-sm text-gray-600">Category</label>
              <select
                className="select select-bordered w-full"
                value={product.category || ""}
                onChange={(e) => updateProduct(i, "category", e.target.value)}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label text-sm text-gray-600">Amount</label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={product.amount}
                onChange={(e) =>
                  updateProduct(i, "amount", parseInt(e.target.value))
                }
              />
            </div>

            <div>
              <label className="label text-sm text-gray-600">Price</label>
              <input
                type="number"
                step="0.01"
                className="input input-bordered w-full"
                value={product.price}
                onChange={(e) =>
                  updateProduct(i, "price", parseFloat(e.target.value))
                }
              />
            </div>

            <div>
              <label className="label text-sm text-gray-600">Discount</label>
              <input
                type="number"
                step="0.01"
                className="input input-bordered w-full"
                value={product.discount || 0}
                onChange={(e) =>
                  updateProduct(i, "discount", parseFloat(e.target.value))
                }
              />
            </div>

            <div>
              <label className="label text-sm text-gray-600">Total Price</label>
              <input
                type="number"
                step="0.01"
                className="input input-bordered w-full"
                value={product.total_price || ""}
                onChange={(e) =>
                  updateProduct(i, "total_price", parseFloat(e.target.value))
                }
              />
            </div>
          </div>
        ))}

        <button className="btn btn-outline w-full" onClick={addProduct}>
          + Add Product
        </button>
      </div>
      <div className="mt-6 space-y-4">
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            className="checkbox checkbox-primary mt-1"
            checked={confirmed}
            onChange={() => setConfirmed(!confirmed)}
          />
          <span>
            I confirm that the above data is accurate and has been validated.
          </span>
        </label>

        <button
          className="btn btn-primary w-full"
          disabled={!confirmed}
          onClick={handleSubmit}
        >
          Submit Receipt
        </button>
      </div>
    </div>
  );
};

export default EditReceiptPage;
