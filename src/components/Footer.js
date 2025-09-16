/* eslint-disable react/no-unescaped-entities */
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-400 p-8 mt-auto">
      <div className="container mx-auto text-center">
        <div className="mb-4">
          <p className="text-sm leading-relaxed">
            This is a fast and free online tool for generating and scanning QR
            codes. It's designed to help you quickly create QR codes from text
            or URLs, and effortlessly scan them from images. This personal
            project was built using Next.js and Tailwind CSS.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4">
          <div className="flex justify-center space-x-4 text-sm">
            <a
              href="https://github.com/AhmedAbdoDev"
              className="hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/3bkrenoDev"
              className="hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://ahmedabdodev.github.io/Portfolio"
              className="hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>
          </div>
        </div>
      </div>
      <div className="text-center pt-4 border-t border-gray-700 text-sm">
        &copy; {new Date().getFullYear()} QR Code Generator. All Rights
        Reserved.
      </div>
    </footer>
  );
}
