import ProductRankingSection from "../../components/Product/ProductRankingSection";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";

import { useDebounce } from "../../axiosRequest/useDebounce";
import { fetchProducts } from "../../store/slices/productsSlice";
import { categories } from "../../utils/categories";

function ProductsOfTheMoment() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.products);
  const [category, setCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 400);

  useEffect(() => {
    dispatch(fetchProducts({ category, searchTerm: debouncedSearch }));
  }, [dispatch, category, debouncedSearch]);

  if (status === "failed") return <p>Error: {error?.detail}</p>;

  return (
    <div className="pb-16">
      <div className="w-full h-full px-2 md:px-4 pt-4 rounded-b-box bg-base-200 pb-2">
        <div className="flex space-x-4 items-end mb-4">
          {/* SEARCH */}
          <div className="w-1/2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search product name..."
              className="input input-bordered w-full h-11 text-sm"
            />
          </div>

          {/* CATEGORY DROPDOWN */}
          <div className="dropdown dropdown-end w-1/2">
            <label
              tabIndex={0}
              className="w-full h-11 px-4 py-2 border border-gray-300 rounded-full flex items-center justify-between bg-base-100 text-sm cursor-pointer"
            >
              {category ? `${category}` : "All categories"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </label>

            <ul
              tabIndex={0}
              className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-full"
            >
              <li>
                <a onClick={() => setCategory("")}>All categories</a>
              </li>
              {categories.map((cat) => (
                <li key={cat}>
                  <a
                    onClick={() => setCategory(cat)}
                    className={category === cat ? "bg-primary text-white" : ""}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ProductRankingSection products={data.results} />
        {status === "loading" && (
          <div className="text-center text-sm text-neutral py-4">
            Loading best deals...
            <span className="loading loading-dots loading-sm ml-2" />
          </div>
        )}

        {status === "failed" && (
          <div className="text-center text-sm text-error py-2">
            Error: {error?.detail || "Something went wrong"}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductsOfTheMoment;
