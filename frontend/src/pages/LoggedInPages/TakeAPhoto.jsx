import { useNavigate } from "react-router-dom";

function TakePhoto() {
  const navigate = useNavigate();
  return (
    <>
      <div className="grid grid-cols-2 items-center px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="text-left text-sm text-primary hover:text-secondary"
        >
          &lt; Back
        </button>
        <h1>Take a Photo</h1>
      </div>
    </>
  );
}

export default TakePhoto;
