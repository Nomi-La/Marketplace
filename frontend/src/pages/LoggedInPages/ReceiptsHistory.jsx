import ReceiptHistoryList from "../../components/History/ReceiptsHistoryList";
import receipts from "../../dummydata/receipt.json"

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchReceipts } from "../../store/slices/receiptsSlice";

function ReceiptsHistory() {

  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.receipts);

  useEffect(() => {
    if (status === "idle") dispatch(fetchReceipts());
  }, [dispatch, status]);

  if (status === "loading") return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error: {error}</p>;

  console.log(JSON.stringify(data, null, 2))

  return (
    <>
      <ReceiptHistoryList receipts={receipts} />
    </>
  );
}

export default ReceiptsHistory;
