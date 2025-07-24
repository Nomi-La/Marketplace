import { Link } from "react-router-dom";

const ProductSection = ({ products }) => {
  const mostConvenientProdcuts = [...products]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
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
      {mostConvenientProdcuts.map((product) => (
        <li className="list-row" key={product.id}>
          <div className="text-left flex-cols space-y-5">
            <div className="uppercase text-lg font-semibold">{product.name}</div>
            <div className="font-semibold opacity-60">
              {`
              ${product.supermarket.toUpperCase()}
              `}
              <br />
              {`
              ${product.distance_km} KM from you
              `}
            </div>
          </div>
          <div className="text-right flex-cols space-y-3">
            <p className="text-sm text-gray-600 font-semibold">
              {`AveragePrice: ${product.avg_price} CHF`}
            </p>
            <p className="text-xl font-bold text-green-600">
              {`Today's price: ${product.current_price} CHF`}
              <br />
              {`saving ${product.saving_percentage}%`}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};
export default ProductSection;
