import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import axios from "axios";

function SingleProductPage() {

  const [searchValue, setSearchValue] = useState("");
  const {id} = useParams();
  const [product, setProduct] = useState(null);
  const [productMarket, setProductMarket] = useState(null);
  const  [singleProductMarket, setSingleProductMarket] = useState(null);
  const [loading1, setLoading1] = useState(true);
  const [loading2, setLoading2] = useState(true);
  const [loading3, setLoading3] = useState(true);

  useEffect(() => {
        axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/products/${id}/`)
        .then((response)=>{
            console.log('nomi', response.data)
            setProduct(response.data)
            setLoading1(false);
        })
        .catch((error) => {
        console.log("Error fetching product:", error);
        setLoading1(false);
        });
    }, [id])

    useEffect(() => {
        axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/products/market/?product=${id}/`)
        .then((response)=>{
            console.log('nomi', response.data)
            setProductMarket(response.data)
            setLoading2(false);
        })
        .catch((error) => {
        console.log("Error fetching Product-Markets:", error);
        setLoading2(false);
        });
    }, [id])

    useEffect(() => {
        if (!searchValue.trim()) {
        setLoading3(false); // או להשאיר כ־true עד שהמשתמש יכניס משהו
        return;
      }
            axios.get(`https://receipt-marketplace.propulsion-learn.ch/backend/api/supermarkets/?id=${searchValue}/`,
            {
      headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,      }
    })
        .then((response)=>{
            console.log('nomi', response.data)
            setSingleProductMarket(response.data)
            setLoading3(false);
        })
        .catch((error) => {
        console.log("Error fetching super-product:", error);
        setLoading3(false);
        });


    }, [searchValue])




  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (<>
      {loading1 && loading2 &&
          product&& productMarket &&
          <><div className="outer-product bg-[moccasin] w-full h-[82vh] border border-[blue] text-black text-left mb-[600px]">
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
            <p className="lowest-detail">
              <h3>
                <b className="primary text-[large]">Lowest price: </b>
                <br />
                <span className="price font-bold text-[deepskyblue]">{product.lowest_info.price} CHF</span>
              </h3>
            </p>
            <p className="lowest-detail">
              {product.lowest_info.discount && <p className="discount text-[red]">discount!</p>}
            </p>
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

        {searchValue && singleProductMarket && loading3 && (
          <div className="result-section">
            <div className="result-title border-t border-b border-[lightgray] p-[15px_10px] my-[15px] w-full">
              <h3><b>{singleProductMarket.supermarket.name}</b></h3>
              <p className="address text-[small] text-[darkgreen]">{singleProductMarket.supermarket.address}</p>
            </div>

            <div className="bottom-result grid grid-cols-[60%_40%]">
              <div className="right-sec">
                <b className="price1 text-[brown]">♦ Latest price: {singleProductMarket.price} CHF</b>
                <p className="discount text-[red]">{singleProductMarket.discount}</p>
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
    </div></>}
  </>);
}

export default SingleProductPage;
