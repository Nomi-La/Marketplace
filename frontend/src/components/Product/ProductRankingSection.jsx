import { useNavigate } from "react-router-dom";

const ProductRankingSection = ({ products = [], lastItemRef }) => {
  const navigate = useNavigate();

  function getSavingPercentage(avg_price, lowest_price) {
    const avg = parseFloat(avg_price);
    const lowest = parseFloat(lowest_price);
    if (!avg || !lowest || isNaN(avg) || isNaN(lowest)) return null;
    const percentage = (lowest * 100) / avg;
    return 100 - percentage;
  }

  const sortedProducts = [...products].sort((a, b) => {
    return (
      getSavingPercentage(b.avg_price, b.lowest_price) -
      getSavingPercentage(a.avg_price, a.lowest_price)
    );
  });

  return (
    <div className="pb-16">
      <ul className="list bg-base-200 rounded-box shadow-md">
        {/* Left Side - Product name and supermarket name */}
        {sortedProducts.map((product, index) => (
          <li
            className="list-row bg-base-100 m-1 shadow-md p-3"
            key={product.id}
            ref={index === sortedProducts.length - 1 ? lastItemRef : null}
          >
            <div
              className="list-col-grow text-left cursor-pointer hover:bg-base-200 p-2 rounded"
              onClick={() => navigate(`/products/${product.id}`)}
            >
              <h4 className="text-lg font-bold">  
                {product.name} {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
              </h4>
              <p className="text-sm text-blue-600">
                {product.supermarket?.name || product.retail_chains || "N/A"}
              </p>
            </div>

            {/* Right side - prices and ranking */}
            <div className="flex flex-col items-end space-y-1 text-right">
              <p className="text-sm text-orange-500 font-semibold">
                Avg price: {Number(product.avg_price || 0).toFixed(2)} CHF
              </p>

              <p className="text-sm text-green-600 font-semibold">
                Lowest price:{" "}
                {product.lowest_price && !isNaN(product.lowest_price)
                  ? `${Number(product.lowest_price).toFixed(2)} CHF`
                  : "N/A"}
              </p>

              <p className="text-xs italic text-gray-500">
                Saving:{" "}
                {(() => {
                  const saving = getSavingPercentage(
                    product.avg_price,
                    product.lowest_price
                  );
                  return saving !== null ? `${saving.toFixed(2)}%` : "N/A";
                })()}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductRankingSection;
