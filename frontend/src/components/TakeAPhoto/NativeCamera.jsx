import React, { useEffect, useRef, useState } from "react";

import { CameraIcon } from "@heroicons/react/24/outline";
import { ArrowLeftCircleIcon as BackIcon } from "@heroicons/react/24/solid";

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
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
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
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      {/* Styled Back Button */}
      <button
        onClick={onBack}
        className="fixed top-5 left-4 z-50 text-left text-sm text-base-100 hover:text-secondary"
      >
        <BackIcon alt="back Icon" className="w-8 h-8" />
      </button>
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

          {/* Take Photo Button - bottom center */}
          <button
            onClick={takePhoto}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 w-14 h-14 bg-white rounded-full border border-gray-300 flex items-center justify-center shadow"
          >
            <CameraIcon alt="Take Photo" className="w-6 h-6 object-contain" />
          </button>
        </>
      )}
    </div>
  );
};

export default NativeCamera;
