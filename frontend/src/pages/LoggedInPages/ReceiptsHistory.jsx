import ReceiptHistoryList from "../../components/History/ReceiptsHistoryList";

import { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

// GET receipts
import { fetchReceipts } from "../../store/slices/receiptsSlice";

function ReceiptsHistory() {
  const dispatch = useDispatch();
  const { data, hasMore, currentPage, status, error } = useSelector(
    (state) => state.receipts
  );
  const observer = useRef();

  const lastReceiptRef = useCallback(
    (node) => {
      if (status === "loading") return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          dispatch(fetchReceipts({ page: currentPage + 1, append: true }));
        }
      });

      if (node) observer.current.observe(node);
    },
    [status, hasMore, currentPage, dispatch]
  );

  useEffect(() => {
    if (status === "idle") dispatch(fetchReceipts({ page: 1, append: false }));
  }, [dispatch, status]);

  if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error {error.detail}</p>;

  let receipts = data.results;
  console.log(data.results);

  return (
    <>
      <ReceiptHistoryList receipts={receipts} lastReceiptRef={lastReceiptRef} />
      {status === "loading" && hasMore && (
        <div className="text-center text-sm text-gray-500 my-4">
          Loading more products...
        </div>
      )}
    </>
  );
}

export default ReceiptsHistory;
