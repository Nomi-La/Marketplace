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
    <ul className="list bg-base-100 rounded-box shadow-md">
      <li className="p-4 pb-2 text-left tracking-wide">
        <Link
          to="/products/of-the-moment/"
          className="text-left-base-content uppercase font-semibold"
        >
          Products Ranking
        </Link>
      </li>
      {sortedProducts.map((product) => (
        <li className="list-row" key={product.id}>
          <div className="text-left flex-cols space-y-5">
            <div className="uppercase text-lg font-semibold">
              {product.name}
            </div>
            <div className="font-semibold opacity-60">
              {`
              ${product.lowest_info?.supermarket?.name?.toUpperCase() || "Unknown Supermarket"}
              `}
              <br />
              {`
              ${product.lowest_info?.supermarket?.address || "No address"}
              `}
            </div>
            <div>Price of {product.lowest_info.date}</div>
          </div>
          <div className="text-right flex-cols space-y-3">
            <p className="text-sm text-gray-600 font-semibold">
              {`Average : ${product.avg_price} CHF`}
            </p>
            <p className="text-xl font-bold text-green-600">
              {`${product.lowest_info.price} CHF`}
              <br />
              {(() => {
                const saving = getSavingPercentage(
                  product.avg_price,
                  product.lowest_info.price
                );
                return saving !== null
                  ? `saving ${saving.toFixed(1)}%`
                  : "saving N/A";
              })()}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
export default ProductSection;
