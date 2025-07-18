import ProductRankingSection from '../../components/Product/ProductRankingSection';
import products from '../../dummydata/products.json';

function ProductsOfTheMoment() {
  return (
    <div className="w-full h-full flex flex-col">
      <ProductRankingSection products={products} />
    </div>
  );
}

export default ProductsOfTheMoment;
