import crop from "../../assets/icons/crop.png";
import check from "../../assets/icons/check.png";

const PhotoPreview = ({ photo, onRetake, onCrop, onSave }) => {
    return (
        <div className="fixed inset-0 bg-black z-40">
            {/* Retake Button (Top Right) */}
            <button
                onClick={onRetake}
                className="fixed top-5 right-5 z-50 text-white text-2xl"
                aria-label="Retake"
            >
                ❌
            </button>

            {/* Centered Photo */}
            <div className="absolute inset-0 flex items-center justify-center">
                <img
                    src={photo}
                    alt="Captured"
                    className="max-w-full max-h-full object-contain"
                />
            </div>

            {/* Crop Button (Bottom Left) */}
            <button
                onClick={onCrop}
                className="fixed bottom-8 left-5 w-14 h-14 bg-white border border-gray-300 rounded-full flex items-center justify-center z-50"
                aria-label="Crop"
            >
                <img src={crop} alt="Crop" className="w-6 h-6 object-contain" />
            </button>

            {/* Save Button (Bottom Right) */}
            <button
                onClick={() => onSave(photo)}
                className="fixed bottom-8 right-5 w-14 h-14 bg-white border border-gray-300 rounded-full flex items-center justify-center z-50"
                aria-label="Save"
            >
                <img
                    src={check}
                    alt="Save"
                    className="w-6 h-6 object-contain"
                />
            </button>
        </div>
    );
};

export default PhotoPreview;
