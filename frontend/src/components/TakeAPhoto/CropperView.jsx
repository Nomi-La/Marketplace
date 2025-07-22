import React, { useState, useRef, useEffect } from "react";
import ReactCrop, {
    centerCrop,
    makeAspectCrop,
    convertToPixelCrop,
} from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

function centerFreeCrop(width, height) {
    return centerCrop(
        makeAspectCrop(
            {
                unit: "%",
                width: 90,
            },
            undefined,
            width,
            height
        ),
        width,
        height
    );
}

const CropperView = ({ src, onCancel, onCropDone }) => {
    const imgRef = useRef(null);
    const [crop, setCrop] = useState();
    const [completedCrop, setCompletedCrop] = useState();

    const onImageLoad = (e) => {
        const { width, height } = e.currentTarget;
        const defaultCrop = centerFreeCrop(width, height);
        setCrop(defaultCrop);
    };

    const handleCropDone = () => {
        const img = imgRef.current;
        if (!img || !completedCrop?.width || !completedCrop?.height) {
            console.warn("Invalid crop");
            return;
        }

        const canvas = document.createElement("canvas");
        const scaleX = img.naturalWidth / img.width;
        const scaleY = img.naturalHeight / img.height;

        // Final cropped area in real pixels
        canvas.width = completedCrop.width * scaleX;
        canvas.height = completedCrop.height * scaleY;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(
            img,
            completedCrop.x * scaleX,
            completedCrop.y * scaleY,
            completedCrop.width * scaleX,
            completedCrop.height * scaleY,
            0,
            0,
            canvas.width,
            canvas.height
        );

        canvas.toBlob(
            (blob) => {
                if (!blob) return console.error("Failed to create blob");
                const url = URL.createObjectURL(blob);
                onCropDone(url);
            },
            "image/jpeg",
            1.0
        ); // Max quality
    };

    return (
        <div className="fixed inset-0 z-50 bg-black text-white flex flex-col items-center justify-center p-4">
            <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) =>
                    setCompletedCrop(
                        convertToPixelCrop(
                            c,
                            imgRef.current.width,
                            imgRef.current.height
                        )
                    )
                }
                aspect={undefined}
            >
                <img
                    ref={imgRef}
                    src={src}
                    onLoad={onImageLoad}
                    alt="Crop preview"
                    style={{ maxHeight: "70vh", objectFit: "contain" }}
                />
            </ReactCrop>

            <div className="flex gap-4 mt-4">
                <button
                    onClick={onCancel}
                    className="bg-gray-600 px-4 py-2 rounded"
                >
                    Cancel
                </button>
                <button
                    onClick={handleCropDone}
                    className="bg-green-500 px-4 py-2 rounded"
                >
                    Done
                </button>
            </div>
        </div>
    );
};

export default CropperView;
