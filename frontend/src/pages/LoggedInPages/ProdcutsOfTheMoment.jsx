import ProductRankingSection from "../../components/Product/ProductRankingSection";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { fetchProducts } from "../../store/slices/productsSlice";

function ProductsOfTheMoment() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status == "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error {error.detail}</p>;
  let products = Array.isArray(data) ? data : data?.results || [];

  return (
    <div className="w-full h-full flex flex-col">
      <ProductRankingSection products={products} />
    </div>
  );
}

export default ProductsOfTheMoment;
