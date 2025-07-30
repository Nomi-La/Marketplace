import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { fetchProductById } from "../../store/slices/productsSlice";
import { fetchProductMarketsByProductId } from "../../store/slices/productMarketSlice";

import ProductDetail from "../../components/Product/ProductDetail";

function SingleProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    selectedProduct: product,
    status,
    error,
  } = useSelector((state) => state.products);

  const productMarkets = useSelector((state) => state.productMarkets.list);
  const productMarketsStatus = useSelector(
    (state) => state.productMarkets.status
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
      dispatch(fetchProductMarketsByProductId(id));
    }
  }, [id, dispatch]);

  if (status === "loading" || !product || productMarketsStatus === "loading") {
    return <div className="p-4 text-center">Loading...</div>;
  }
  if (status === "failed" || productMarketsStatus === "failed") {
    return <div className="p-4 text-center text-red-500">Error: {error}</div>;
  }

  return <ProductDetail product={product} productMarket={productMarkets} />;
}

export default SingleProductPage;
