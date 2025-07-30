import ProductRankingSection from "../../components/Product/ProductRankingSection";

import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect, useRef, useCallback } from "react";

import { useDebounce } from "../../axiosRequest/useDebounce";
import { fetchProducts } from "../../store/slices/productsSlice";

function ProductsOfTheMoment() {
  const [category, setCategory] = useState("");
  const dispatch = useDispatch();
  const { data, hasMore, currentPage, status, error } = useSelector(
    (state) => state.products
  );
  const observer = useRef();
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 400);

  const lastItemRef = useCallback(
    (node) => {
      if (status === "loading" || !hasMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          dispatch(fetchProducts({ page: currentPage + 1, append: true }));
        }
      });

      if (node) observer.current.observe(node);
    },
    [status, hasMore, currentPage, dispatch]
  );

  useEffect(() => {
    dispatch(
      fetchProducts({
        page: 1,
        append: false,
        searchTerm: debouncedSearch,
        category,
      })
    );
  }, [dispatch, debouncedSearch, category]);

  /*   if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
*/

  if (status === "failed") return <p>Error {error.detail}</p>;
  let products = data.results;
  console.log(products);

  return (
    <div className="w-full h-full px-2 md:px-4 pt-4 bg-base-200 pb-16">
      <div className="flex space-x-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search product name..."
          className="input input-bordered w-full max-w-xs mb-4"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select"
        >
          <option value="">All categories</option>
          <option value="fruit">Fruit</option>
          <option value="dairy">Dairy</option>
          <option value="vegetable">Vegetable</option>
          <option value="meat">Meat</option>
        </select>
      </div>
      <ProductRankingSection products={products} lastItemRef={lastItemRef} />
      {status === "loading" && hasMore && (
        <div className="text-center text-xs text-neutral py-2">
          Loading more deals
          <span className="loading loading-dots loading-xl"></span>
        </div>
      )}

      {status === "failed" && (
        <div className="text-center text-sm text-error py-2">
          Error: {error?.detail || "Something went wrong"}
        </div>
      )}
    </div>
  );
}

export default ProductsOfTheMoment;
