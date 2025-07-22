const PhotoPreview = ({ photo, onRetake, onCrop, onSave }) => {
    return (
        <div className="w-full h-screen bg-black flex flex-col items-center justify-center">
            <img
                src={photo}
                alt="Captured"
                className="max-w-full max-h-[80%] mb-4"
            />
            <div className="flex gap-3">
                <button
                    onClick={onRetake}
                    className="bg-white px-4 py-2 rounded"
                >
                    🔁 Retake
                </button>
                <button
                    onClick={onCrop}
                    className="bg-yellow-400 px-4 py-2 rounded"
                >
                    ✂️ Crop
                </button>
                <button
                    onClick={() => onSave(photo)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    💾 Save
                </button>
            </div>
        </div>
    );
};

export default PhotoPreview;
