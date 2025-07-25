const ReceiptForm = ({ receipt, products }) => {
  if (!receipt) {
    return <p>Loading receipt data...</p>;
  }
  console.log(receipt.receipt_products)

  return (
    <div>
      <h2>Receipt of {receipt.receipt_date}</h2>
      <p>Uploaded {receipt.upload_date}</p>
      <p>Retail chain: {receipt.supermarkets.retail_chain}</p>
      <div>
        <h3>Products</h3>
        {products.map(prod => (
          <div>{prod.name}</div>
        ))}
      </div>
    </div>
  );
};
export default ReceiptForm;
