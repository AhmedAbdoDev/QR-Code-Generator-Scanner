"use client";

import { useState, useRef } from "react";
import jsQR from "jsqr";

export default function QrScanner() {
  const [scanResult, setScanResult] = useState("");
  const [error, setError] = useState("");
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null); // Ref for the hidden file input

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    setError("");
    setScanResult("");

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        // Resize canvas to image dimensions
        canvas.width = img.width;
        canvas.height = img.height;

        // Draw the image onto the canvas
        ctx.drawImage(img, 0, 0, img.width, img.height);

        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          setScanResult(code.data);
        } else {
          setError("No QR code found in the image. Please try another image.");
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleButtonClick = () => {
    // Programmatically click the hidden file input
    fileInputRef.current.click();
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="mb-4 text-center text-2xl font-bold text-gray-200">
        Scan QR Code from Image
      </h2>

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        ref={fileInputRef}
        className="hidden" // Hides the original input
      />

      {/* Custom, styled button */}
      <button
        onClick={handleButtonClick}
        className="mb-4 flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 5-4z"
            clipRule="evenodd"
          />
        </svg>
        <span>Choose Image</span>
      </button>

      <canvas ref={canvasRef} className="hidden"></canvas>

      {scanResult && (
        <p className="mt-4 text-center text-green-400">
          Scan result:{" "}
          <span className="font-semibold text-white">{scanResult}</span>
        </p>
      )}
      {error && (
        <p className="mt-4 text-center text-red-500">
          Error: <span className="font-semibold text-white">{error}</span>
        </p>
      )}
    </div>
  );
}
