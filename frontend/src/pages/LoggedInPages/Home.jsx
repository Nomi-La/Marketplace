import HistorySection from "../../components/History/HistorySectionHome";
import ProductSection from "../../components/Product/ProductSectionHomePage";
import receipts from "../../dummydata/receipt.json"
import products from "../../dummydata/products.json"

const Home = () => {
  return (
    <div className="h-full w-full flex flex-col space-y-10">
      <ProductSection products={products} />
      <HistorySection receipts={receipts} />
    </div>
  );
};

export default Home;