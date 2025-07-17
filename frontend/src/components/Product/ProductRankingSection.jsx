import React from "react";

const ProductRankingSection = ({ products }) => {
  return (
    <section className="w-full h-[60%] overflow-y-auto p-4 bg-base-100">
      <div className="space-y-3">
        {products.map((product) => (
          <div
          key={product.id}
          className="bg-white shadow rounded p-4 border border-gray-300 flex justify-between items-start"
        >
          {/* Left side - info */}
          <div className="flex flex-col space-y-1">
            <p className="text-lg font-semibold text-black">{product.name}</p>
            <p className="text-sm text-blue-600">
              {product.supermarket} <br />
              {product.distance_km} km from you
            </p>
          </div>
        
          {/* Right side - prices and ranking */}
          <div className="flex flex-col items-end space-y-1">
            <p className="text-sm text-orange-500 font-semibold">
              Average price: {product.avg_price} $
            </p>
            <p className="text-sm text-green-600 font-semibold">
              CHF {product.current_price}<br />saving {product.saving_percentage}%
            </p>
        
            {/* Medal logic */}
            {product.rank <= 3 && (
              <div className="mt-2 text-xl">
              {product.rank === 1
                ? '🥇'
                : product.rank === 2
                ? '🥈'
                : product.rank === 3
                ? '🥉'
                : `#${product.rank}`}
            </div>
            )}
          </div>
        </div>
        ))}
      </div>
    </section>
  );
};

export default ProductRankingSection;
