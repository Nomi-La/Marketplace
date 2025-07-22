import React, { useEffect, useRef, useState } from "react";

const NativeCamera = ({ onCapture, onBack }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const enableCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 9999 },
                        height: { ideal: 9999 },
                        facingMode: "environment",
                    },
                });
                const track = stream.getVideoTracks()[0];
                const settings = track.getSettings();
                console.log(
                    "📸 Actual resolution:",
                    settings.width,
                    "x",
                    settings.height
                );

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera error:", err);
                setError(
                    "Camera access denied. Please enable it in your browser settings."
                );
            }
        };

        enableCamera();

        return () => {
            if (videoRef.current?.srcObject) {
                videoRef.current.srcObject
                    .getTracks()
                    .forEach((track) => track.stop());
            }
        };
    }, []);

    const takePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        const { videoWidth, videoHeight } = video;

        canvas.width = videoWidth;
        canvas.height = videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, videoWidth, videoHeight);

        const dataUrl = canvas.toDataURL("image/jpeg", 1.0);
        onCapture(dataUrl);
    };

    return (
        <div className="absolute inset-0 top-[80px] bg-black overflow-hidden">
            {error ? (
                <p className="text-white p-4">{error}</p>
            ) : (
                <>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                    />
                    <canvas ref={canvasRef} className="hidden" />

                    <button
                        onClick={takePhoto}
                        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-white text-black px-6 py-2 rounded-full z-20"
                    >
                        📸 Take Photo
                    </button>
                </>
            )}
        </div>
    );
};

export default NativeCamera;
