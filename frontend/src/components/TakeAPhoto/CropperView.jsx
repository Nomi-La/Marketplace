import React, { useState, useRef, useEffect } from "react";
import ReactCrop, { convertToPixelCrop } from "react-image-crop";
import check from "../../assets/icons/check.png";
import "react-image-crop/dist/ReactCrop.css";

function CropperView({ src, onCancel, onCropDone }) {
    const imgRef = useRef(null);
    const [crop, setCrop] = useState(undefined);
    const [completedCrop, setCompletedCrop] = useState();

    const onImageLoad = (e) => {
        const { width, height } = e.currentTarget;
        setCrop({
            unit: "px",
            width,
            height,
            x: 0,
            y: 0,
        }); // full image crop by default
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
        );
    };

    return (
        <div className="fixed inset-0 z-50 bg-black text-white">
            {/* Cancel button (top-right) */}
            <button
                onClick={onCancel}
                className="fixed top-5 right-5 z-50 text-white text-2xl"
                aria-label="Cancel Crop"
            >
                ❌
            </button>

            {/* Image + cropper centered */}
            <div className="absolute inset-0 flex items-center justify-center">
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
                        className="max-w-full max-h-[90vh] object-contain"
                    />
                </ReactCrop>
            </div>

            {/* Done button bottom center (like "Take Photo" style) */}
            <button
                onClick={handleCropDone}
                className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-14 h-14 bg-white border border-gray-300 rounded-full flex items-center justify-center z-50"
                aria-label="Crop Done"
            >
                <img
                    src={check}
                    alt="Done"
                    className="w-6 h-6 object-contain"
                />
            </button>
        </div>
    );
}

export default CropperView;
