import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { searchProductMarketsBySupermarket } from "../../store/slices/productMarketSlice"

function ProductDetail({ product, productMarket }) {
  const dispatch = useDispatch();
  const { searchResults, searchStatus } = useSelector(
    (state) => state.productMarkets
  );

  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (searchValue && product?.id) {
      dispatch(
        searchProductMarketsBySupermarket({
          productId: product.id,
          query: searchValue,
        })
      );
    }
  };

  return (
    <div className="outer-product bg-[moccasin] w-full h-[82vh] border border-[blue] text-black text-left mb-[600px]">
      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h1 className="product-title font-bold text-[x-large] text-center">
          {product.name}
        </h1>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="upper-product grid grid-cols-[70%_30%]">
          <p className="upper-detail text-[medium]">
            Last Update: {product.update_date}
          </p>
          <p className="upper-detail text-[medium] text-right">
            {product.category}
          </p>
          <p className="upper-detail text-[medium]">
            Comparisons: {product.receipt_products}
          </p>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h3 className="product-pricing">
          <b className="primary text-[large]">Average price: </b>
          <br />
          <span className="price font-bold text-[deepskyblue]">
            {product.avg_price} CHF
          </span>
        </h3>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="lowest-product grid grid-cols-[50%_50%]">
          <div className="lowest-sec">
            <div className="lowest-detail">
              <h3>
                <b className="primary text-[large]">Lowest price: </b>
                <br />
                <span className="price font-bold text-[deepskyblue]">
                  {product.lowest_info.price} CHF
                </span>
              </h3>
            </div>
            <div className="lowest-detail">
              {product.lowest_info.discount && (
                <p className="discount text-[red]">discount!</p>
              )}
            </div>
            <p className="lowest-detail">{product.lowest_info.date}</p>
          </div>

          <div className="lowest-right text-right">
            <p className="lowest-detail">
              <b>Supermarket</b>
            </p>
            <p className="lowest-detail">
              {product.lowest_info.supermarket.name}
            </p>
            <p className="lowest-detail text-[small]">
              {product.lowest_info.supermarket.address}
            </p>
          </div>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="highest-price grid grid-cols-[1fr_1fr]">
          <h3>
            <b className="primary text-[large]">Highest Price:</b>
            <br />
            <span className="price font-bold text-[deepskyblue]">
              {product.highest_info.price} CHF
            </span>
          </h3>
          <p className="text-right">{product.highest_info.date}</p>
          {product.highest_info.discount && (
            <p className="discount text-[red]">discount</p>
          )}
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="price-comparison max-h-[300px] overflow-y-scroll">
          <h3 className="comparison-title text-center text-[large] font-bold underline">
            Price comparison
          </h3>
          <ul className="price-list">
            {productMarket
              .slice()
              .sort((a, b) => Number(a.price) - Number(b.price))
              .map((singleProduct) => (
                <li className="price-item py-[5px]" key={singleProduct.id}>
                  <b className="price1 text-[brown]">
                    ♦ Price: {singleProduct.price} CHF
                  </b>
                  <br />→ {singleProduct.supermarket.name}
                  <br />
                  <span className="address text-[small] text-[darkgreen]">
                    {singleProduct.supermarket.address}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h3 className="comparison-title text-center text-[large] font-bold underline">
          Search price by supermarket:
        </h3>
        <form
          className="search-bar text-center my-[15px]"
          onSubmit={handleSubmit}
        >
          <input
            className="input border px-[12px] py-[6px] rounded w-full max-w-md"
            type="text"
            placeholder="Type supermarket name or address"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        {searchStatus === "loading" && (
          <p className="text-center text-sm text-gray-400 mt-4">Searching...</p>
        )}

        {searchStatus === "succeeded" && searchResults.length > 0 && (
          <div className="result-section mt-4">
            {searchResults.map((market) => (
              <div
                key={market.id}
                className="result-title border-t border-b border-[lightgray] p-3 my-3 w-full"
              >
                <h3>
                  <b>{market.supermarket.name}</b>
                </h3>
                <p className="text-sm text-[darkgreen]">
                  {market.supermarket.address}
                </p>
                <p className="mt-2 text-[brown]">♦ Price: {market.price} CHF</p>
                <p className="text-[red]">
                  {market.discount ? "Discount!" : "No discount"}
                </p>
                <p className="text-sm">{market.date}</p>
                <p className="text-[red] mt-2">
                  {Number(market.price - product.avg_price).toFixed(2)} CHF
                  {Number(product.avg_price) > Number(market.price)
                    ? " cheaper "
                    : Number(product.avg_price) < Number(market.price)
                    ? " more expensive "
                    : " equal "}
                  than average
                </p>
              </div>
            ))}
          </div>
        )}

        {searchStatus === "succeeded" && searchResults.length === 0 && (
          <p className="text-center text-sm text-gray-500 mt-4">
            No results found for “{searchValue}”
          </p>
        )}

        {searchStatus === "failed" && (
          <p className="text-center text-sm text-red-500 mt-4">
            Error fetching results. Try again later.
          </p>
        )}
      </div>
    </div>
  );
}
export default ProductDetail;
