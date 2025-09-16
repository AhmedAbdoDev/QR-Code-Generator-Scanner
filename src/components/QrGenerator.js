"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function QrGenerator() {
  const [inputText, setInputText] = useState("");

  return (
    <div className="flex flex-col items-center">
      <div className="w-full">
        <label
          htmlFor="text-input"
          className="mb-2 block text-sm font-medium text-gray-400"
        >
          Enter your text or URL here:
        </label>
        <input
          id="text-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full rounded-lg border border-gray-600 bg-gray-700 p-3 text-white placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Example: https://google.com"
        />
      </div>
      {inputText && (
        <div className="mt-6">
          <QRCodeSVG value={inputText} size={256} />
        </div>
      )}
    </div>
  );
}
