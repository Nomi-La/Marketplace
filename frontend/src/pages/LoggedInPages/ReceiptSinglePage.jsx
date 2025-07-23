import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchReceiptById } from "../../store/slices/receiptsSlice";

import ReceiptForm from "../../components/Receipt/ReceiptForm";

const SingleReceiptPage = () => {
  const { receiptId } = useParams();
  const dispatch = useDispatch();

  const { selectedReceipt, status, error } = useSelector((state) => state.receipts);

  useEffect(() => {
    dispatch(fetchReceiptById(receiptId));
  }, [dispatch, receiptId]);

  if (status === "loading") return <p>Loading receipt...</p>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!selectedReceipt) return <p>No receipt found.</p>;

  console.log(JSON.stringify(selectedReceipt, null, 2))

  return (
    <div>
      <h2>Receipt {receiptId}</h2>
      <ReceiptForm receipt={selectedReceipt.results}/>
    </div>
  );
};

export default SingleReceiptPage;
