import HistorySection from "../../components/History/HistorySectionHome";
import receipts from "../../dummydata/receipt.json"

const Home = () => {
  return (
    <div className="h-full w-full flex flex-col">
      <HistorySection receipts={receipts} />
    </div>
  );
};

export default Home;