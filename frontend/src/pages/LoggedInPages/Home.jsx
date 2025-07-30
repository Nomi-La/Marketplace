import HistorySection from "../../components/History/HistorySectionHome";
import ProductSection from "../../components/Product/ProductSectionHomePage";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { fetchProducts } from "../../store/slices/productsSlice";
import { fetchReceipts } from "../../store/slices/receiptsSlice";

const Home = () => {
  const dispatch = useDispatch();

  const { user: reduxUser } = useSelector((state) => state.auth);
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const user = reduxUser || storedUser;

  const name = user?.first_name?.[0]
    ? user.first_name.charAt(0).toUpperCase() + user.first_name.slice(1)
    : user?.username?.[0]
      ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
      : "You";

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
      <div className="bg-base-200 rounded-b-box m-0 py-4 px-2">
        <div className="card bg-base-100 shadow-md border border-base-300 p-2">
          <p className="text-md font-bold">Hey, {name}!</p>
          <p className="text-md">Ready to find the best Deals?</p>
        </div>
      </div>
      <div className="divider" />
      <ProductSection products={products} />
      <div className="divider" />
      <HistorySection receipts={receipts} />
    </div>
  );
};

export default Home;
