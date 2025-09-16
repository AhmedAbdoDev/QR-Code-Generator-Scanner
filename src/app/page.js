"use client";

import QrGenerator from "@/components/QrGenerator";
import QrScanner from "@/components/QrScanner";
import { useState } from "react";
export default function Home() {
  const [activeTab, setActiveTab] = useState("generator");
  return (
    <main className="min-h-screen flex flex-1 flex-col items-center justify-center bg-gray-900 p-6">
      <div className="w-full max-w-md rounded-xl bg-gray-800 p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-200">
          QR Code Generator & Scanner
        </h1>
        <div className="mb-6 flex w-full rounded-lg bg-gray-700 p-1">
          <button
            onClick={() => setActiveTab("generator")}
            className={`w-1/2 rounded-md p-3 text-center font-medium ${
              activeTab === "generator"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-300 hover:bg-gray-600"
            }`}
          >
            Generator
          </button>
          <button
            onClick={() => setActiveTab("scanner")}
            className={`w-1/2 rounded-md p-3 text-center font-medium ${
              activeTab === "scanner"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-300 hover:bg-gray-600"
            }`}
          >
            Scanner
          </button>
        </div>
        {activeTab === "generator" && <QrGenerator />}
        {activeTab === "scanner" && <QrScanner />}
      </div>
    </main>
  );
}
