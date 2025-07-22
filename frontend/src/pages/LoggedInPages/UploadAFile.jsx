import React, { useState } from "react";

const UploadFile = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [uploadComplete, setUploadComplete] = useState(false);
    const [error, setError] = useState(null);

    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        // Check file type
        const validImageTypes = ["image/jpeg", "image/png"];
        if (!validImageTypes.includes(selectedFile.type)) {
            setError("Only PNG or JPG images are allowed.");
            return;
        }

        // Check file size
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
                            capture="environment"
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
                        className={`mt-6 w-full py-3 rounded-xl text-white font-semibold transition ${
                            uploadComplete
                                ? "bg-blue-600"
                                : "bg-gray-300 cursor-not-allowed"
                        }`}
                        disabled={!uploadComplete}
                    >
                        Save
                    </button>
                )}
            </div>
        </div>
    );
};

export default UploadFile;
