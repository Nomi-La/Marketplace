import HistorySection from "../../components/History/HistorySectionHome";
import ProductSection from "../../components/Product/ProductSectionHomePage";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { fetchProducts } from "../../store/slices/productsSlice";
import { fetchReceipts } from "../../store/slices/receiptsSlice";

const Home = () => {
  const dispatch = useDispatch();
  const {
    data: productsData,
    status: productsStatus,
    error: productsError,
  } = useSelector((state) => state.products);
  const {
    data: receiptsData,
    status: receiptsStatus,
    error: receiptsError,
  } = useSelector((state) => state.receipts);


  useEffect(() => {
    if (productsStatus === "idle" && receiptsStatus == "idle") {
      dispatch(fetchProducts({ page: 1, append: false }));
      dispatch(fetchReceipts({ page: 1, append: false }));
    }
  }, [dispatch, productsStatus, receiptsStatus]);

  if (productsStatus === "loading" || receiptsStatus == "loading") {
    return <span className="loading loading-dots loading-xl"></span>;
  }
  if (productsStatus === "failed" || receiptsStatus === "failed") {
    return (
      <p className="text-red-500">
        Error:{" "}
        {productsError?.detail || receiptsError?.detail || "Unknown error"}
      </p>
    );
  }

  let products = productsData.results;
  let receipts = receiptsData.results;

  console.log("Products: ", products);
  console.log("Receipts: ", receipts);


  return (
    <div className="h-full w-full flex flex-col space-y-10 bg-base-100 pb-16">
      
      <ProductSection products={products} />
      <div className="divider" />
      <HistorySection receipts={receipts} />
    </div>
  );
};

export default Home;
