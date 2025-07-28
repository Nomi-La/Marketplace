import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { fetchReceiptById } from "../../store/slices/receiptsSlice";
import { fetchReceiptProductById } from "../../store/slices/receiptProductsSlice";

import ReceiptForm from "../../components/Receipt/ReceiptForm";

const SingleReceiptPage = () => {
  const { receiptId } = useParams();
  const serachParamID = `?id=${receiptId}`;

  const dispatch = useDispatch();
  const { selectedReceipt, status, error } = useSelector(
    (state) => state.receipts
  );

  const receiptProducts = useSelector(
    (state) => state.receiptProducts.data.results
  );

  useEffect(() => {
    dispatch(fetchReceiptById(receiptId));
    dispatch(fetchReceiptProductById(serachParamID));
  }, [dispatch, receiptId, serachParamID]);

  if (status === "loading")
    return <span className="loading loading-dots loading-xl"></span>;
  if (status === "failed") return <p>Error: {error}</p>;
  if (!selectedReceipt) return <p>No receipt found.</p>;

  /*   console.log(JSON.stringify(selectedReceipt, null, 2));
  console.log(JSON.stringify(receiptProducts, null, 2)); */

  return (
    <div>
      <ReceiptForm receipt={selectedReceipt} products={receiptProducts} />
    </div>
  );
};

export default SingleReceiptPage;
