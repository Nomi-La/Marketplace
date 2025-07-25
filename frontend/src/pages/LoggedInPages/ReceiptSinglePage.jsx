import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { fetchReceiptById } from "../../store/slices/receiptsSlice";
import { fetchReceiptProductById } from "../../store/slices/receiptProductsSlice";

import ReceiptForm from "../../components/Receipt/ReceiptForm";

const SingleReceiptPage = () => {
  const { receiptId } = useParams();
  const serachParamID = `?id=${receiptId}`

  const dispatch = useDispatch();
  const { selectedReceipt, status, error } = useSelector(
    (state) => state.receipts
  );

  const receiptProducts = useSelector((state) => state.receiptProducts.data.results)


  useEffect(() => {
    dispatch(fetchReceiptById(receiptId));
    dispatch(fetchReceiptProductById(serachParamID))
  }, [dispatch, receiptId]);

  if (status === "loading") return <span className="loading loading-dots loading-xl"></span>;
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
/* 
 <div className="flex flex-col items-end gap-2 font-semibold text-right w-1/2">
                        {receipt.receipt_products 
                        .slice()
                        .sort(
                          (a, b) => b.price - a.price
                        ) /* we will need the implementation of logic behind the most convenients product in that moment in that list
                        .slice(0, 3) 
                        .map(
                          (
                            item,
                            index /* product, without including index, cause we have the id of the receipt product
                          ) => (
                            <div
                              key={`${item.name}-${receipt.id}`} 
                              className="flex items-center gap-2"
                            >
                              <span>{item.name}</span> 
                              <span className="text-lg">
                                {index === 0 && "🥇"}
                                {index === 1 && "🥈"}
                                {index === 2 && "🥉"}
                              </span>
                            </div>
                          )
                        )}
                    </div>
                     */
