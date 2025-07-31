import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  searchProductMarketsBySupermarket,
  resetSearch,
} from "../../store/slices/productMarketSlice";
import { useEffect } from "react";
import { ArrowLeftCircleIcon } from "@heroicons/react/24/solid";

function ProductDetail({ product, productMarket }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { searchResults, searchStatus } = useSelector(
    (state) => state.productMarkets
  );

  useEffect(() => {
    dispatch(resetSearch());
    setSearchValue("");
  }, [product?.id, dispatch]);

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
    <div className="mb-16">
      <div className="space-y-2 bg-base-200 rounded-b-box p-2">
        <button onClick={() => navigate(-1)} className="flex">
          <ArrowLeftCircleIcon className="h-8 w-8" />
        </button>

        {/* 1. Product Header */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body text-center">
            <h1 className="text-2xl font-bold">{product.name}</h1>
          </div>
        </div>

        {/* 2. Overview Stats */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          <div className="stat">
            <p className="stat-title text-neutral">Last Update</p>
            <p className="text-sm">{product.update_date}</p>
          </div>
          <div className="stat">
            <p className="stat-title text-neutral">Category</p>
            <p className="text-sm capitalize">{product.category}</p>
          </div>
          <div className="stat">
            <p className="stat-title text-neutral">Comparisons</p>
            <p className="text-sm">{product.receipt_products}</p>
          </div>
        </div>

        {/* 3. Price Stats */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          <div className="stat">
            <p className="stat-title text-neutral">Average price</p>
            <p className="stat-value text-primary text-lg">
              {product.avg_price} CHF
            </p>
          </div>

          <div className="stat">
            <div className="w-full flex justify-between items-start">
              {/* Left column: price + date */}
              <div className="w-1/2 text-left">
                <p className="stat-title text-neutral">Lowest price</p>
                <p className="stat-value text-accent text-lg">
                  {product.lowest_info.price} CHF
                </p>
                {product.lowest_info.discount && (
                  <p className="discount text-error text-xs">Discount!</p>
                )}
                <div className="stat-desc">{product.lowest_info.date}</div>
              </div>

              {/* Right column: supermarket */}
              <div className="w-1/2 text-right">
                <p className="stat-title text-neutral">Supermarket</p>
                <p className="lowest-detail capitalize">
                  {product.lowest_info.supermarket.name}
                </p>
                <p className="lowest-detail text-[small] capitalize">
                  {product.lowest_info.supermarket.address}
                </p>
              </div>
            </div>
          </div>

          <div className="stat">
            <div className="w-full flex justify-between items-start">
              {/* Left column: price + date */}
              <div className="w-1/2 text-left">
                <p className="stat-title text-neutral">Highest price</p>
                <p className="stat-value text-error text-lg">
                  {product.highest_info.price} CHF
                </p>
                {product.highest_info.discount && (
                  <p className="discount text-error text-xs">Discount</p>
                )}
                <div className="stat-desc">{product.highest_info.date}</div>
              </div>

              {/* Right column: supermarket */}
              <div className="w-1/2 text-right"></div>
            </div>
          </div>
        </div>

        {/* 4. Price Comparison List */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          {/* Header stat */}
          <div className="stat w-full">
            <p className="stat-value text-primary text-lg">Price Comparison</p>
          </div>
          {/* Data stats */}
          {productMarket
            .slice()
            .sort((a, b) => Number(a.price) - Number(b.price))
            .map((item) => (
              <div key={item.id} className="stat w-full lg:w-1/2">
                <div className="flex w-full items-start">
                  {/* Left half */}
                  <div className="w-1/2">
                    <p className="stat-title text-neutral text-left">Price:</p>
                    <p className="stat-value text-accent text-lg text-left">
                      CHF {Number(item.price).toFixed(2)}
                    </p>
                    <p className="text-error text-left text-xs">
                      {item.discount ? "Discount!" : "No discount"}
                    </p>
                    <p className="stat-desc text-left">{item.date}</p>
                    {/* <p className="text-error text-xs mt-1 text-left">
                        {Number(item.price - product.avg_price).toFixed(2)}{" "}
                        CHF
                        {Number(product.avg_price) > Number(item.price)
                          ? " cheaper "
                          : Number(product.avg_price) < Number(item.price)
                          ? " more expensive "
                          : " equal "}
                        than average
                      </p> */}
                  </div>
                  {/* Right half */}
                  <div className="w-1/2 text-right">
                    <p className="lowest-detail capitalize">
                      {item.supermarket.name}
                    </p>
                    <p className="lowest-detail text-[small] capitalize">
                      {item.supermarket.address}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* 5. Search by Supermarket */}
        <div className="card bg-base-100 shadow rounded-box">
          <div className="card-body">
            <h3 className="stat-value text-primary text-lg">
              Search Price by Supermarket
            </h3>
            <form className="form-control mt-2" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  className="input input-bordered flex-1"
                  type="text"
                  placeholder="Type supermarket name or address"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
            </form>
          </div>

          {searchStatus === "loading" && (
            <p className="text-center text-sm text-neutral mt-4">
              Searching...
            </p>
          )}

          {searchStatus === "succeeded" && searchResults.length > 0 && (
            <div className="result-section">
              {searchResults.map((market) => (
                <div
                  key={market.id}
                  className="border-t border-[lightgray] p-[15px_10px] my-[15px] w-full rounded-md bg-base-100"
                >
                  <div className="mb-2">
                    <h3 className="text-lg font-semibold">
                      {market.supermarket.name}
                    </h3>
                    <p className="text-xs text-neutral capitalize">
                      {market.supermarket.address}
                    </p>
                  </div>

                  <div className="bottom-result grid grid-cols-[80%_20%] m-4 gap-2">
                    <div className="right-sec text-left">
                      <p className="stat-title text-neutral">Latest price: </p>
                      <p className="stat-value text-error text-lg">
                        {market.price} CHF
                      </p>
                      <p className="text-error text-xs">
                        {market.discount ? "Discount!" : "No discount"}
                      </p>
                      <div className="stat-desc">{market.date}</div>
                      <p className="text-error text-xs mt-1">
                        {Number(market.price - product.avg_price).toFixed(2)}{" "}
                        CHF
                        {Number(product.avg_price) > Number(market.price)
                          ? " cheaper "
                          : Number(product.avg_price) < Number(market.price)
                            ? " more expensive "
                            : " equal "}
                        than average
                      </p>
                    </div>
                    <div className="left-sec"></div>
                  </div>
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
    </div>
  );
}
export default ProductDetail;
