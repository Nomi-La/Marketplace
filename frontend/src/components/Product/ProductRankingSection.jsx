import React from "react";
import { useNavigate } from "react-router-dom";

const ProductRankingSection = ({ products }) => {
  function getSavingPercentage(avg_price, lowest_price) {
    const percentage = (lowest_price * 100) / avg_price;
    return 100 - percentage;
  }

  const sortedProducts = [...products].sort((a, b) => {
    return (
      getSavingPercentage(b.avg_price, b.lowest_last) -
      getSavingPercentage(a.avg_price, a.lowest_last)
    );
  });

  const navigate = useNavigate();
  return (
    <>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {/* Left Side - Product name and supermarket name */}
        {sortedProducts.map((product, index) => (
          <li className="list-row" key={product.id}>
            <div
              className="list-col-grow text-left"
              onClick={navigate(`products/${product.id}`)}
            >
              <h4 className="font-semibold">
                {product.name} {index === 0 && "🥇"}
                {index === 1 && "🥈"}
                {index === 2 && "🥉"}
              </h4>
              <div>
                <p className="text-sm text-blue-600">{product.lowest_super}</p>
              </div>
            </div>
            {/* Right side - prices and ranking */}
            <div className="flex flex-col items-end space-y-1 text-right">
              <p className="text-sm text-orange-500 font-semibold">
                Average price: {product.avg_price} $
              </p>
              <p className="text-sm text-green-600 font-semibold">
                {product.lowest_last} CHF
              </p>
              <br />
              <p className="text-xs italic text-gray-500">
                Saving:{" "}
                {getSavingPercentage(
                  product.avg_price,
                  product.lowest_last
                ).toFixed(2)}
                %
              </p>

              <p>{product.last_update}</p>
              </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ProductRankingSection;
