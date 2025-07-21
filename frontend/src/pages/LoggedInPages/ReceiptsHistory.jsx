import LeftBarStatsPage from "../../components/Bars/LeftSideBarStatsPage";
import ReceiptHistoryList from "../../components/History/ReceiptsHistoryList";
import receipts from "../../dummydata/receipt.json"

function ReceiptsHistory() {
  return (
    <>
      <ReceiptHistoryList receipts={receipts} />
      <LeftBarStatsPage />
    </>
  );
}

export default ReceiptsHistory;
