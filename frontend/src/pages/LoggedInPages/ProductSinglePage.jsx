import './product.css'
let product = {
    "id": 3,
    "name": "Cucamber",
    "category": "Vegetable",
    "avg_price": "7.50",
    "update_date": "28/07/2025",
    "lowest_price": "7.50",
    "highest_price": "7.50",
    "lowest_info": {
        "price": "7.50",
        "discount": true,
        "date": "26/07/2025",
        "supermarket": {
            "id": 1,
            "name": "Migros Wiedikon",
            "address": "birmensdorfstrasse 75, 8055, Zurich",
            "retail_chain": "Migros"
        }
    },
    "highest_info": {
        "price": "7.50",
        "discount": true,
        "date": "26/07/2025",
        "supermarket": {
            "id": 1,
            "name": "Migros Wiedikon",
            "address": "birmensdorfstrasse 75, 8055, Zurich",
            "retail_chain": "Migros"
        }
    },
    "receipt_products": 1,
    "retail_chains": []
}
function SingleProductPage() {

  return <>
  <div className="outer-product">

      <div className="diver">
          <h1 className="product-title">{product.name}</h1>
      </div>

      <div className="diver">
        <div className="upper-product">
            <p className="upper-detail">Last Update: {product.update_date}</p>
            <p className="upper-detail" style={{"text-align": "right"}}>{product.category}</p>
            <p className="upper-detail">Comparisons: {product.receipt_products}</p>
        </div>
      </div>

      <div className="diver">
          <h3 className="product-pricing"><b className="primary">Average price: </b>{product.avg_price}</h3>
      </div>

      <div className="diver">
          <div className="lowest-product">

              <div className="lowest-sec">
                  <p className="lowest-detail">
                      <h3><b className="primary">Lowest price: </b>{product.lowest_info.price}</h3>
              </p>

                  <p className="lowest-detail">
                      {product.lowest_info.discount &&
                          <p className="discount">discount!</p>}</p>

                  <p className="lowest-detail">{product.lowest_info.date}</p>
              </div>

              <div className="lowest-right">
                  <p className="lowest-detail"><b>Supermarket</b></p>
                  <p className="lowest-detail">{product.lowest_info.supermarket.name}</p>
                  <p className="lowest-detail" style={{"font-size": "small"}}>
                      {product.lowest_info.supermarket.address}
                  </p>
              </div>


          </div>
      </div>

      <div className="diver">

          <div className="highest-price">
            <h3><b className="primary">Highest Price:</b> {product.highest_info.price}</h3>
              <p style={{"text-align": "right"}}>{product.highest_info.date}</p>
              {product.highest_info.discount && <p className="discount">discount</p>}

          </div>

      </div>

      <div className="diver">
          <div className="price-comparison">
            <h3>Price comparison</h3>
              </div>

      </div>

      <div className="diver">filter product by supermarket</div>

          </div>
  </>
}

export default SingleProductPage;
