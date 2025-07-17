const HistorySection = ({ receipts }) => {
  return (
    <section className="w-full h-[40%] bg-base-100 p-4 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4">History</h2>
      <div className="space-y-3">
        {receipts.map((receipt) => (
          <div
            key={receipt.receipt_id}
            className="bg-white shadow rounded p-4 flex justify-between items-center"
          >
            <div>
              <p className="text-sm text-gray-500">ID: {receipt.receipt_id}</p>
              <p className="text-lg font-semibold text-gray-800">
                {receipt.store.name}
              </p>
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
        ))}
      </div>
    </section>
  );
};

export default HistorySection;