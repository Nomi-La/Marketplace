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
console.log(singleProductMarket, productMarket, product);

/* const [searchValue, setSearchValue] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
  }; */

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
