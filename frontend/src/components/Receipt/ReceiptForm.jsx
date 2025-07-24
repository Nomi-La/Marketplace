


const ReceiptForm = ({ receipt }) => {
  if (!receipt) {
    return <p>Loading receipt data...</p>;
  }

  return (
    <div>
      <h2>Edit Receipt #{receipt.id}</h2>
      {/* il resto del form */}
    </div>
  );
};
export default ReceiptForm;
