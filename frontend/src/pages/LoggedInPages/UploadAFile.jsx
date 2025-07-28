import React, { useState } from "react";

const UploadFile = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [uploadComplete, setUploadComplete] = useState(false);
    const [error, setError] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        const validImageTypes = ["image/jpeg", "image/png"];
        if (!validImageTypes.includes(selectedFile.type)) {
            setError("Only PNG or JPG images are allowed.");
            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setError("File size exceeds 10MB limit.");
            return;
        }

        setError(null);
        setFile(selectedFile);
        uploadFile(selectedFile);
    };

    const uploadFile = (file) => {
        setUploading(true);
        setProgress(0);

        const fakeUpload = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(fakeUpload);
                    setUploading(false);
                    setUploadComplete(true);
                }
                return prev + 20;
            });
        }, 150);
    };

    const sendFileToAPI = async () => {
        if (!file || !uploadComplete) return;

        setIsAnalyzing(true);

        const formData = new FormData();
        formData.append("image", file, file.name);

        try {
            const response = await fetch(
                // "http://localhost:8000/backend/api/ai/analyze-receipt/",
                "https://receipt-marketplace.propulsion-learn.ch/backend/api/ai/analyze-receipt/",
                {
                    method: "POST",
                    // headers: {
                    //   Authorization: `Bearer ${token}`,
                    // },
                    body: formData,
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Upload failed");
            }

            console.log("Result:", result);
        } catch (err) {
            console.error("API upload error:", err);
            setError("Failed to send file to API.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const clearFile = () => {
        setFile(null);
        setUploading(false);
        setProgress(0);
        setUploadComplete(false);
        setError(null);
    };

    return (
        <div className="flex items-center justify-center h-screen p-6 bg-white">
            <div className="w-full max-w-md border border-dashed border-gray-300 p-6 rounded-xl text-center">
                {!file && (
                    <>
                        <label
                            htmlFor="upload-input"
                            className="cursor-pointer text-blue-600 underline"
                        >
                            Tap to upload photo
                            <div className="text-sm text-gray-400">
                                (PNG or JPG — Max 10MB)
                            </div>
                        </label>
                        <input
                            id="upload-input"
                            type="file"
                            accept="image/png, image/jpeg"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </>
                )}

                {error && (
                    <div className="text-red-500 text-sm mt-2">{error}</div>
                )}

                {file && uploading && (
                    <div>
                        <div className="mb-2 font-medium">{file.name}</div>
                        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                            <div
                                className="bg-blue-600 h-3 rounded-full transition-all duration-200"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <div className="text-sm text-gray-500">
                            Uploading Document... {progress}%
                        </div>
                    </div>
                )}

                {file && uploadComplete && (
                    <div>
                        <div className="text-green-600 font-semibold mb-2">
                            Upload Complete
                        </div>
                        <div className="text-sm text-gray-600 mb-2">
                            {file.name}
                        </div>
                        <button
                            className="text-red-500 text-sm underline"
                            onClick={clearFile}
                        >
                            Clear File
                        </button>
                    </div>
                )}

                {file && (
                    <button
                        onClick={sendFileToAPI}
                        className={`mt-6 w-full py-3 rounded-xl text-white font-semibold transition ${
                            uploadComplete
                                ? "bg-blue-600 hover:bg-blue-700"
                                : "bg-gray-300 cursor-not-allowed"
                        }`}
                        disabled={!uploadComplete}
                    >
                        Save
                    </button>
                )}
            </div>

            {/* Analyzing overlay like in TakeAPhoto */}
            {isAnalyzing && (
                <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4 text-white">
                        <div className="loading loading-bars loading-lg text-primary"></div>
                        <p className="text-xl font-semibold animate-pulse">
                            Analyzing your receipt...
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadFile;
