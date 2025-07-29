import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useCallback } from "react";

import { fetchReceiptById } from "../../store/slices/receiptsSlice";
import { fetchReceiptProductById } from "../../store/slices/receiptProductsSlice";

import ReceiptForm from "../../components/Receipt/ReceiptForm";

const SingleReceiptPage = () => {
  const { receiptId } = useParams();
  const dispatch = useDispatch();

  const { selectedReceipt, status, error } = useSelector(
    (state) => state.receipts
  );
  const {
    data,
    currentPage,
    hasMore,
    status: productStatus,
  } = useSelector((state) => state.receiptProducts);

  const observer = useRef();

  const lastProductRef = useCallback(
    (node) => {
      if (productStatus === "loading") return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          dispatch(
            fetchReceiptProductById({ receiptId, page: currentPage + 1 })
          );
        }
      });

      if (node) observer.current.observe(node);
    },
    [dispatch, receiptId, currentPage, hasMore, productStatus]
  );

  useEffect(() => {
    dispatch(fetchReceiptById(receiptId));
    dispatch(fetchReceiptProductById({ receiptId, page: 1 }));
  }, [dispatch, receiptId]);

  if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!selectedReceipt) return <p>No receipt found.</p>;

  /*   console.log(JSON.stringify(selectedReceipt, null, 2));
  console.log(JSON.stringify(receiptProducts, null, 2)); */

  return (
    <div>
      <ReceiptForm
        receipt={selectedReceipt}
        products={data.results}
        lastProductRef={lastProductRef}
      />
      {status === "loading" && hasMore && (
        <div className="text-center text-sm text-gray-500 my-4">
          Loading more products...
        </div>
      )}
    </div>
  );
};

export default SingleReceiptPage;
