import React from "react";


const ProductRankingSection = ({ products }) => {
  return (
    <>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {/* Left Side - Product name and supermarket name */}
        {products.map((product) => (
          <li className="list-row" key={product.id}>
            <div className="list-col-grow text-left">
              <div className="uppercase font-semibold opacity-60">
                {product.name}
              </div>
              <div>
                <p className="text-sm text-blue-600">
                  {product.supermarket} <br />
                  {product.distance_km} km from you
                </p>
              </div>
            </div>
            {/* Right side - prices and ranking */}
            <div className="flex flex-col items-end space-y-1 text-right">
              <p className="text-sm text-orange-500 font-semibold">
                Average price: {product.avg_price} $
              </p>
              <p className="text-sm text-green-600 font-semibold">
                CHF {product.current_price}
                <br />
                saving {product.saving_percentage}%
              </p>

              {/* Medal logic */}
              {product.rank <= 3 && (
                <div className="mt-2 text-4xl">
                  {product.rank === 1
                    ? "🥇"
                    : product.rank === 2
                    ? "🥈"
                    : product.rank === 3
                    ? "🥉"
                    : `#${product.rank}`}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ProductRankingSection;
