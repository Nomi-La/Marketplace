import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import axios from "axios";

let product = {
  id: 3,
  name: "Cucamber",
  category: "Vegetable",
  avg_price: "7.50",
  update_date: "28/07/2025",
  lowest_price: "7.50",
  highest_price: "7.50",
  lowest_info: {
    price: "7.50",
    discount: true,
    date: "26/07/2025",
    supermarket: {
      id: 1,
      name: "Migros Wiedikon",
      address: "birmensdorfstrasse 75, 8055, Zurich",
      retail_chain: "Migros",
    },
  },
  highest_info: {
    price: "7.50",
    discount: true,
    date: "26/07/2025",
    supermarket: {
      id: 1,
      name: "Migros Wiedikon",
      address: "birmensdorfstrasse 75, 8055, Zurich",
      retail_chain: "Migros",
    },
  },
  receipt_products: 1,
  retail_chains: [],
};

let productMarket = [
  {
    id: 1,
    product: "Meet",
    price: "13.00",
    discount: true,
    date: "02/05/2025",
    supermarket: {
      id: 3,
      name: "Coop HB",
      address: "bahnhofstrasse 25, 8005, Zurich",
      retail_chain: "Coop",
    },
    receipt_products: 2,
  },
  {
    id: 2,
    product: "Meet",
    price: "7.00",
    discount: false,
    date: "02/06/2025",
    supermarket: {
      id: 1,
      name: "Coop Lussan",
      address: "lussanstrasse 25, 5025, Lussan",
      retail_chain: "Coop",
    },
    receipt_products: 1,
  },
  {
    id: 4,
    product: "Meet",
    price: "10.00",
    discount: true,
    date: "27/07/2025",
    supermarket: {
      id: 5,
      name: "Coop Wiedikon",
      address: "birmensdorfstrasse 25, 8055, Zurich",
      retail_chain: "Coop",
    },
    receipt_products: 1,
  },
];

let singleProductMarket = {
  id: 5,
  product: "Kiwi",
  price: "18.00",
  discount: false,
  date: "27/07/2025",
  supermarket: {
    id: 10,
    name: "Migro Uetikon",
    address: "uetikonstrasse 14, 8070, Uetikon",
    retail_chain: "Migros",
  },
  receipt_products: 1,
};

function SingleProductPage() {
  const [searchValue, setSearchValue] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
  };
  //   const [searchValue, setSearchValue] = useState("");
  // const {id} = useParams();
  // const [product, setProduct] = useState(null);
  // const [productMarket, setProductMarket] = useState(null);
  // const  [singleProductMarket, setSingleProductMarket] = useState(null);
  // const [loading1, setLoading1] = useState(true);
  // const [loading2, setLoading2] = useState(true);
  // const [loading3, setLoading3] = useState(true);
  //
  // useEffect(() => {
  //       axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/products/${id}/`)
  //       .then((response)=>{
  //           console.log('nomi', response.data)
  //           setProduct(response.data)
  //           setLoading1(false);
  //       })
  //       .catch((error) => {
  //       console.log("Error fetching product:", error);
  //       setLoading1(false);
  //       });
  //       axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/products/market/?product=${id}/`)
  //       .then((response)=>{
  //           console.log('nomi', response.data)
  //           setProductMarket(response.data)
  //           setLoading2(false);
  //       })
  //       .catch((error) => {
  //       console.log("Error fetching Product-Markets:", error);
  //       setLoading2(false);
  //       });
  //   }, [id])
  //
  //   useEffect(() => {
  //           axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/products/market/?supermarket_id=${searchValue}/`)
  //       .then((response)=>{
  //           console.log('productMarket', response.data)
  //           setSingleProductMarket(response.data)
  //           setLoading3(false);
  //       })
  //       .catch((error) => {
  //       console.log("Error fetching super-product:", error);
  //       setLoading3(false);
  //       });
  return (
    <div className="outer-product bg-[moccasin] w-full h-[82vh] border border-[blue] text-black text-left mb-[600px]">
      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h1 className="product-title font-bold text-[x-large] text-center">{product.name}</h1>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="upper-product grid grid-cols-[70%_30%]">
          <p className="upper-detail text-[medium]">Last Update: {product.update_date}</p>
          <p className="upper-detail text-[medium] text-right">{product.category}</p>
          <p className="upper-detail text-[medium]">Comparisons: {product.receipt_products}</p>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h3 className="product-pricing">
          <b className="primary text-[large]">Average price: </b>
          <br />
          <span className="price font-bold text-[deepskyblue]">{product.avg_price} CHF</span>
        </h3>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="lowest-product grid grid-cols-[50%_50%]">
          <div className="lowest-sec">
            <div className="lowest-detail">
              <h3>
                <b className="primary text-[large]">Lowest price: </b>
                <br />
                <span className="price font-bold text-[deepskyblue]">{product.lowest_info.price} CHF</span>
              </h3>
            </div>
            <div className="lowest-detail">
              {product.lowest_info.discount && <p className="discount text-[red]">discount!</p>}
            </div>
            <p className="lowest-detail">{product.lowest_info.date}</p>
          </div>

          <div className="lowest-right text-right">
            <p className="lowest-detail"><b>Supermarket</b></p>
            <p className="lowest-detail">{product.lowest_info.supermarket.name}</p>
            <p className="lowest-detail text-[small]">{product.lowest_info.supermarket.address}</p>
          </div>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="highest-price grid grid-cols-[1fr_1fr]">
          <h3>
            <b className="primary text-[large]">Highest Price:</b>
            <br />
            <span className="price font-bold text-[deepskyblue]">{product.highest_info.price} CHF</span>
          </h3>
          <p className="text-right">{product.highest_info.date}</p>
          {product.highest_info.discount && <p className="discount text-[red]">discount</p>}
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <div className="price-comparison max-h-[300px] overflow-y-scroll">
          <h3 className="comparison-title text-center text-[large] font-bold underline">Price comparison</h3>
          <ul className="price-list">
            {productMarket
              .slice()
              .sort((a, b) => Number(a.price) - Number(b.price))
              .map((singleProduct) => (
                <li className="price-item py-[5px]" key={singleProduct.id}>
                  <b className="price1 text-[brown]">♦ Price: {singleProduct.price} CHF</b>
                  <br />
                  → {singleProduct.supermarket.name}
                  <br />
                  <span className="address text-[small] text-[darkgreen]">{singleProduct.supermarket.address}</span>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="diver bg-white w-full border-b border-black p-[14px_20px]">
        <h3 className="comparison-title text-center text-[large] font-bold underline">Search price by supermarket:</h3>
        <form className="search-bar text-center my-[15px]" onSubmit={handleSubmit}>
          <input
            className="input border px-[12px] py-[6px] rounded w-full max-w-md"
            type="text"
            placeholder="Type supermarket name or address"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </form>

        {searchValue && (
          <div className="result-section">
            <div className="result-title border-t border-b border-[lightgray] p-[15px_10px] my-[15px] w-full">
              <h3><b>{singleProductMarket.supermarket.name}</b></h3>
              <p className="address text-[small] text-[darkgreen]">{singleProductMarket.supermarket.address}</p>
            </div>

            <div className="bottom-result grid grid-cols-[60%_40%]">
              <div className="right-sec">
                <b className="price1 text-[brown]">♦ Latest price: {singleProductMarket.price} CHF</b>
                <p className="discount text-[red]">{singleProductMarket.discount.toString()}</p>
                <p className="address text-[small] text-[darkgreen]">{singleProductMarket.date}</p>
                <p className="discount text-[red]">
                  <br />
                  {singleProductMarket.price - product.avg_price} CHF
                  {Number(product.avg_price) > Number(singleProductMarket.price)
                    ? ' cheaper '
                    : Number(product.avg_price) < Number(singleProductMarket.price)
                    ? ' expensive '
                    : ' equal '}
                  to average
                </p>
              </div>

              <div className="left-sec"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SingleProductPage;
