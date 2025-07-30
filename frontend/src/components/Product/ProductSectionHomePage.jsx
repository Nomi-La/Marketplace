import { Link } from "react-router-dom";

const ProductSection = ({ products = [] }) => {
  function getSavingPercentage(avg_price, lowest_price) {
    const avg = parseFloat(avg_price);
    const lowest = parseFloat(lowest_price);
    if (!avg || !lowest || isNaN(avg) || isNaN(lowest)) return null;
    const percentage = (lowest * 100) / avg;
    return 100 - percentage;
  }

  const sortedProducts = [...products]
    .sort((a, b) => {
      return (
        getSavingPercentage(b.avg_price, b.lowest_price) -
        getSavingPercentage(a.avg_price, a.lowest_price)
      );
    })
    .slice(0, 3);

  return (
    <div className="bg-base-200 rounded-b-box m-0 py-4">
      <fieldset className="my-4 border-none p-0">
        <legend className="text-lg font-semibold text-base-content px-2">
          <Link to="/products/of-the-moment/" className="hover:underline">
            Products Ranking
          </Link>
        </legend>
      </fieldset>

      <ul className="space-y-4 list-none m-0 p-2">
        {sortedProducts.map((product, index) => {
          const saving = getSavingPercentage(
            product.avg_price,
            product.lowest_price
          );
          return (
            <li
              key={product.id}
              className="card bg-base-100 shadow-md border border-base-300"
            >
              <div className="card-body p-4">
                {/* Product title */}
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
                {/* Store info */}
                <p className="text-left text-sm opacity-70 mb-1 leading-snug capitalize">
                  {product.lowest_info?.supermarket?.name
                    ? product.lowest_info.supermarket.name.toUpperCase()
                    : "UNKNOWN SUPERMARKET"}
                  <br />
                  {product.lowest_info?.supermarket?.address || "No address"}
                </p>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-base-content font-semibold">
                    Average: {product.avg_price} CHF
                    <div className=" text-xs text-left mt-1 opacity-80">
                      Price of {product.lowest_info.date}
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-xl font-bold text-accent">
                      {product.lowest_info.price} CHF
                    </div>
                    <div className="text-xs text-accent-content opacity-80">
                      {saving !== null
                        ? `saving ${saving.toFixed(1)}%`
                        : "saving N/A"}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProductSection;
