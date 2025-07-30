import { useState } from "react";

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
    <div className="mb-16">
      <div className="space-y-2 bg-base-200 rounded-b-box p-2">
        {/* 1. Product Header */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body text-center">
            <h1 className="text-2xl font-bold">{product.name}</h1>
          </div>
        </div>

        {/* 2. Overview Stats */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          <div className="stat">
            <p className="stat-title text-neutral">Last Update</p>
            <p className="text-sm">{product.update_date}</p>
          </div>
          <div className="stat">
            <p className="stat-title text-neutral">Category</p>
            <p className="text-sm">{product.category}</p>
          </div>
          <div className="stat">
            <p className="stat-title text-neutral">Comparisons</p>
            <p className="text-sm">{product.receipt_products}</p>
          </div>
        </div>

        {/* 3. Price Stats */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          <div className="stat">
            <p className="stat-title text-neutral">Average price</p>
            <p className="stat-value text-primary text-lg">
              {product.avg_price} CHF
            </p>
          </div>

          <div className="stat">
            <div className="w-full flex justify-between items-start">
              {/* Left column: price + date */}
              <div className="w-1/2 text-left">
                <p className="stat-title text-neutral">Lowest price</p>
                <p className="stat-value text-accent text-lg">
                  {product.lowest_info.price} CHF
                </p>
                {product.lowest_info.discount && (
                  <p className="discount text-error">discount!</p>
                )}
                <div className="stat-desc">{product.lowest_info.date}</div>
              </div>

              {/* Right column: supermarket */}
              <div className="w-1/2 text-right">
                <p className="stat-title text-neutral">Supermarket</p>
                <p className="lowest-detail capitalize">
                  {product.lowest_info.supermarket.name}
                </p>
                <p className="lowest-detail text-[small] capitalize">
                  {product.lowest_info.supermarket.address}
                </p>
              </div>
            </div>
          </div>

          <div className="stat">
            <div className="w-full flex justify-between items-start">
              {/* Left column: price + date */}
              <div className="w-1/2 text-left">
                <p className="stat-title text-neutral">Highest price</p>
                <p className="stat-value text-error text-lg">
                  {product.highest_info.price} CHF
                </p>
                {product.highest_info.discount && (
                  <p className="discount text-error">discount</p>
                )}
                <div className="stat-desc">{product.highest_info.date}</div>
              </div>

              {/* Right column: supermarket */}
              <div className="w-1/2 text-right"></div>
            </div>
          </div>
        </div>

        {/* 4. Price Comparison List */}
        <div className="stats stats-vertical lg:stats-horizontal shadow bg-base-100 rounded-box w-full">
          {/* Header stat */}
          <div className="stat w-full">
            <p className="stat-value text-primary text-lg">Price Comparison</p>
          </div>
          {/* Data stats */}
          {productMarket
            .slice()
            .sort((a, b) => Number(a.price) - Number(b.price))
            .map((item) => (
              <div key={item.id} className="stat w-full lg:w-1/2">
                <div className="flex w-full items-start">
                  {/* Left half */}
                  <div className="w-1/2">
                    <p className="stat-title text-neutral text-left">Price:</p>
                    <p className="stat-value text-accent text-lg text-left">
                      CHF {Number(item.price).toFixed(2)}
                    </p>
                  </div>
                  {/* Right half */}
                  <div className="w-1/2 text-right">
                    <p className="lowest-detail capitalize">
                      {item.supermarket.name}
                    </p>
                    <p className="lowest-detail text-[small] capitalize">
                      {item.supermarket.address}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* 5. Search by Supermarket */}
        <div className="card bg-base-100 shadow rounded-box">
          <div className="card-body">
            <h3 className="text-center text-lg font-bold underline">
              Search price by supermarket
            </h3>
            <form className="form-control mt-2" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  className="input input-bordered flex-1"
                  type="text"
                  placeholder="Type supermarket name or address"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
            </form>
          </div>
          {searchValue && (
            <div className="result-section">
              <div className="result-title border-t border-b border-[lightgray] p-[15px_10px] my-[15px] w-full">
                <h3 className="text-lg">
                  {singleProductMarket.supermarket.name}
                </h3>
                <p className="address text-xs text-neutral capitalize">
                  {singleProductMarket.supermarket.address}
                </p>
              </div>

              <div className="bottom-result grid grid-cols-[70%_30%] m-4">
                <div className="right-sec text-left">
                  <p className="text-neutral">Latest price: </p>
                  <b className="price1 text-error">
                    {singleProductMarket.price} CHF
                  </b>
                  <p className="discount text-error">
                    {singleProductMarket.discount.toString()}
                  </p>
                  <p className="address text-[small] text-neutral">
                    {singleProductMarket.date}
                  </p>
                  <p className="discount text-error text-xs">
                    <br />
                    {singleProductMarket.price - product.avg_price} CHF
                    {Number(product.avg_price) >
                    Number(singleProductMarket.price)
                      ? " cheaper "
                      : Number(product.avg_price) <
                          Number(singleProductMarket.price)
                        ? " more expensive "
                        : " equal "}
                    than average
                  </p>
                </div>

                <div className="left-sec"></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SingleProductPage;
