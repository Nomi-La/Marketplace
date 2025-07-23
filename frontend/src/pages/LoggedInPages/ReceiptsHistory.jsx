import ReceiptHistoryList from "../../components/History/ReceiptsHistoryList";

import receipts from "../../dummydata/receipt.json" //DUMMYDATA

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
  if (status === "failed") return <p>Error {error.detail}</p>

  console.log(JSON.stringify(data, null, 2))

  return (
    <>
      <ReceiptHistoryList receipts={data.results} />
      {/* we will pass data.results when we will have receipts in our backend */}
    </>
  );
}

export default ReceiptsHistory;
