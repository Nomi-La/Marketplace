import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { fetchProductById } from "../../store/slices/productsSlice";

function SingleProductPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle" && productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, status, productId]);

  if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error {error.detail}</p>;
  
  let product = data.results;
  console.log(product);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Single Product Page</h1>
      <pre className="bg-gray-100 p-4 rounded">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default SingleProductPage;
