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
    <ul className="list">
      {/* Left Side - Product name and supermarket name */}
      {sortedProducts.map((product, index) => (
        <li
          className="bg-base-100 m-1 shadow-md p-2 rounded-box"
          key={product.id}
          ref={index === sortedProducts.length - 1 ? lastItemRef : null}
        >
          <div
            className="cursor-pointer rounded-box hover:bg-base-300 p-2 rounded transition"
            onClick={() => navigate(`/products/${product.id}`)}
          >
            {/* Product name + emoji */}
            <div className="flex items-center justify-between w-full">
              <h3 className="text-left text-xl font-semibold text-primary capitalize">
                {product.name}
              </h3>
              <h4 className="text-2xl font-bold">
                {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
              </h4>
            </div>

            {/* Avg + Lowest prices */}
            <div className="mt-2 space-y-1">
              <div className="flex items-center justify-between w-full">
                <div className="text-left">
                  <p className="stat-desc">Avg price: </p>
                  <p className="text-sm text-error font-semibold">
                    {Number(product.avg_price || 0).toFixed(2)} CHF
                  </p>
                </div>
                <div className="text-right">
                  <p className="stat-desc">Lowest price: </p>
                  <p className="text-sm text-success font-semibold">
                    {product.lowest_price && !isNaN(product.lowest_price)
                      ? `${Number(product.lowest_price).toFixed(2)} CHF`
                      : "N/A"}
                  </p>
                </div>
              </div>

              <p className="text-xs text-right italic text-neutral">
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
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProductRankingSection;
