"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IoApertureOutline } from "react-icons/io5";
import { IoMdPlay } from "react-icons/io";
import { FaRegImage } from "react-icons/fa";
import AnimatedDiamonds from "../components/AnimatedDiamonds";
import SelfieModal from "../components/SelfieModal";

export default function ResultPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isSelfie, setIsSelfie] = useState(false);
  const [hoveredSide, setHoveredSide] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showCameraPrompt, setShowCameraPrompt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

const handleFileChange = (e) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
      setIsSelfie(false);
      localStorage.setItem("skinstricIsSelfie", "false");
      setError("");
    };
    reader.readAsDataURL(file);
  }
};

  // Receives the captured selfie from SelfieModal and shows it in the Preview box
const handleSelfieCapture = (capturedDataUrl) => {
  setPreviewUrl(capturedDataUrl);
  setIsSelfie(true);
  localStorage.setItem("skinstricIsSelfie", "true");
  setError("");
  setIsCameraOpen(false);
};

  const handleProceed = async () => {
    if (!previewUrl || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      try {
        localStorage.setItem("skinstricImage", previewUrl);
      } catch (storageErr) {
        console.warn("Image too large for localStorage:", storageErr);
      }

      const base64Image = previewUrl.includes(",")
        ? previewUrl.split(",")[1]
        : previewUrl;

      const response = await fetch("/api/phase-two", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64Image }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || "Failed to analyze image.");
      }

      const selfieConfirmed =
      isSelfie || localStorage.getItem("skinstricIsSelfie") === "true";
      localStorage.setItem("skinstricIsSelfie", JSON.stringify(selfieConfirmed));
      localStorage.setItem("skinstricPhaseTwoResult", JSON.stringify(result));
      router.push("/select");
    } catch (err) {
      console.error("Proceed error:", err);
      setError(err.message || "Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

    return (
    <>
      <div className="pt-16">
        <div className="min-h-[92vh] flex flex-col bg-white text-[#1A1B1C] relative md:pt-16 justify-center overflow-hidden">
          <div className="absolute top-2 left-9 md:left-8 text-left">
            <p className="font-semibold text-xs md:text-sm">TO START ANALYSIS</p>
          </div>

          {/* Center two-option stage */}
          <div className="flex-[0.4] md:flex-1 flex flex-col md:flex-row items-center xl:justify-center relative mb-0 md:mb-30 -space-y-5 md:space-y-0">
            {/* LEFT OPTION: Scan Face */}
            <div
              onMouseEnter={() => setHoveredSide("camera")}
              onMouseLeave={() => setHoveredSide(null)}
               className={`relative md:absolute md:left-[55%] lg:left-[50%] xl:left-[40%] translate-y-[-1%] md:translate-y-0 md:-translate-x-full flex flex-col items-center justify-center ${
                showCameraPrompt ? "z-30" : "z-10"
              }`}
            >
              <div className="w-67.5 h-67.5 md:w-120.5 md:h-120.5" />

              <AnimatedDiamonds isHovered={hoveredSide === "camera"} />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <button
                  type="button"
                  aria-label="Camera Icon"
                  disabled={isSubmitting}
                  onClick={() => setShowCameraPrompt(true)}
                 className="relative z-10 w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-[#1A1B1C] bg-white flex items-center justify-center hover:scale-105 duration-500 ease-in-out cursor-pointer disabled:opacity-50"
                >
                  <IoApertureOutline className="w-16 h-16 md:w-22 md:h-22 text-[#1A1B1C]" />
                </button>

                <div className="absolute bottom-[-1%] md:bottom-auto md:top-[22%] md:left-[63%] -translate-y-5 md:translate-y-0 text-center md:text-left">
                  <svg
                    width="66"
                    height="59"
                    viewBox="0 0 66 59"
                    fill="none"
                    className="hidden md:block absolute -left-16 top-4 pointer-events-none"
                  >
                    <line x1="2" y1="57" x2="54" y2="7" stroke="#1A1B1C" strokeWidth="1" />
                    <circle cx="56" cy="5" r="3" fill="white" stroke="#1A1B1C" strokeWidth="1" />
                  </svg>

                  <p className="text-xs md:text-sm font-normal mt-1 leading-6 whitespace-nowrap">
                    ALLOW A.I.
                    <br />
                    TO SCAN YOUR FACE
                  </p>
                </div>

                {/* Camera Permission Prompt (placed below button for clean mobile stacking) */}
                {showCameraPrompt && (
                  <div className="z-50 mt-6 md:mt-0 md:absolute md:top-[54%] md:left-[63%] w-72 sm:w-80 bg-[#1A1B1C] text-[#FCFCFC] shadow-lg">
                    {/* Prompt Header */}
                    <div className="px-5 pt-4 pb-10">
                      <p className="text-xs font-semibold tracking-wider uppercase">
                        ALLOW A.I. TO ACCESS YOUR CAMERA
                      </p>
                    </div>

                    {/* Bottom Action Bar: DENY / ALLOW */}
                    <div className="border-t border-white/20 flex justify-end items-center px-5 py-2.5 gap-6 text-xs font-semibold tracking-wider uppercase">
                      <button
                        type="button"
                        onClick={() => setShowCameraPrompt(false)}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                      >
                        DENY
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowCameraPrompt(false);
                          setIsCameraOpen(true);
                        }}
                        className="text-white hover:text-gray-300 transition-colors cursor-pointer"
                      >
                        ALLOW
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT OPTION: Access Gallery */}
            <div
              onMouseEnter={() => setHoveredSide("gallery")}
              onMouseLeave={() => setHoveredSide(null)}
              className="relative md:absolute md:left-[45%] lg:left-[50%] xl:left-[55%] flex flex-col items-center mt-12 md:mt-0 justify-center translate-y-[-10%] md:translate-y-0 transition-opacity duration-300 opacity-100"
            >
              <div className="w-67.5 h-67.5 md:w-120.5 md:h-120.5" />

              <AnimatedDiamonds isHovered={hoveredSide === "gallery"} />

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <button
                  type="button"
                  aria-label="Photo Upload Icon"
                  disabled={isSubmitting}
                  onClick={() => fileInputRef.current?.click()}
                  className="relative z-10 w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-[#1A1B1C] bg-white flex items-center justify-center hover:scale-105 duration-500 ease-in-out cursor-pointer disabled:opacity-50"
                >
                  <FaRegImage className="w-14 h-14 md:w-20 md:h-20 text-[#1A1B1C]" />
                </button>

                <div className="absolute bottom-[-1%] md:bottom-[20%] md:right-[63%] -translate-y-5 md:translate-y-0 text-center md:text-right">
                  <svg
                    width="67"
                    height="60"
                    viewBox="0 0 67 60"
                    fill="none"
                    className="hidden md:block absolute -right-16 -top-9 pointer-events-none"
                  >
                    <line x1="65" y1="2" x2="12" y2="52" stroke="#1A1B1C" strokeWidth="1" />
                    <circle cx="10" cy="54" r="3" fill="white" stroke="#1A1B1C" strokeWidth="1" />
                  </svg>

                  <p className="text-xs md:text-sm font-normal mt-1 leading-6 whitespace-nowrap">
                    ALLOW A.I.
                    <br />
                    ACCESS GALLERY
                  </p>
                </div>
              </div>
            </div>

            {/* Top-right Preview Box */}
            <div className="absolute -top-18.75 right-7 md:-top-12.5 md:right-8 transition-opacity duration-300 opacity-100">
              <h1 className="text-xs md:text-sm font-normal mb-1">Preview</h1>
              <div className="w-24 h-24 md:w-32 md:h-32 border border-gray-300 overflow-hidden bg-white">
                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt="Captured or uploaded preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <input
              ref={fileInputRef}
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              type="file"
            />
          </div>

          {/* Loading / Error Status Banner */}
          {(isSubmitting || error) && (
            <div className="fixed top-20 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
              <div className="bg-white/95 border border-[#1A1B1C] px-5 py-2.5 shadow-sm">
                {isSubmitting && (
                  <p className="text-xs md:text-sm font-semibold tracking-wider uppercase animate-pulse text-[#1A1B1C]">
                    PREPARING YOUR ANALYSIS...
                  </p>
                )}
                {error && (
                  <p className="text-xs md:text-sm text-red-600 font-medium">
                    {error}
                  </p>
                )}
              </div>
            </div>
          )}

         {/* Bottom Navigation: BACK & PROCEED */}
        <div className="relative z-30 pt-4 md:pt-0 pb-8 bg-white">
          <div className="w-full flex justify-between px-8 md:px-9">
            {/* Left: BACK Button */}
            <button
              type="button"
              aria-label="Back"
              onClick={() => router.push("/testing")}
              className="group flex items-center cursor-pointer text-[#1A1B1C]"
            >
              {/* Mobile / Small Screen Diamond */}
              <span className="relative w-12 h-12 flex md:hidden items-center justify-center border border-[#1A1B1C] rotate-45 group-hover:scale-105 transition-transform duration-300">
                <span className="-rotate-45 text-xs font-semibold">BACK</span>
              </span>

              {/* Desktop Diamond + Arrow + Label */}
              <div className="hidden md:flex flex-row relative justify-center items-center">
                <div className="w-12 h-12 flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                <span className="absolute left-3.75 bottom-3.25 scale-[0.9] rotate-180 text-[#1A1B1C] group-hover:scale-[0.92] ease duration-300">
                  <IoMdPlay />
                </span>
                <span className="text-sm font-semibold ml-6 text-[#1A1B1C]">
                  BACK
                </span>
              </div>
            </button>

            {/* Right: PROCEED Button */}
            {previewUrl && (
              <button
                type="button"
                aria-label="Proceed"
                disabled={isSubmitting}
                onClick={handleProceed}
                className="group flex items-center cursor-pointer text-[#1A1B1C] disabled:opacity-50"
              >
                {/* Mobile / Small Screen Diamond */}
                <span className="relative w-12 h-12 flex md:hidden items-center justify-center border border-[#1A1B1C] rotate-45 group-hover:scale-105 transition-transform duration-300">
                  <span className="-rotate-45 text-xs font-semibold tracking-tight">
                    {isSubmitting ? "..." : "PROCEED"}
                  </span>
                </span>

                {/* Desktop Label + Diamond + Arrow */}
                <div className="hidden md:flex flex-row relative justify-center items-center">
                  <span className="text-sm font-semibold mr-6 text-[#1A1B1C]">
                    PROCEED
                  </span>
                  <div className="w-12 h-12 flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                  <span className="absolute right-3.75 bottom-3.25 scale-[0.9] text-[#1A1B1C] group-hover:scale-[0.92] ease duration-300">
                    <IoMdPlay />
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>

       {/* Live Selfie Modal */}
        <SelfieModal
          isOpen={isCameraOpen}
          onClose={() => setIsCameraOpen(false)}
          onCapture={handleSelfieCapture}
        />
      </div>
{isSubmitting && (
  <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 backdrop-blur-xs">
    <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
      {/* Reuse your rotating dotted diamonds */}
      <AnimatedDiamonds isHovered={true} />

      {/* Center Status Text + Pulsing Dots */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-[#1A1B1C]">
          PREPARING YOUR ANALYSIS...
        </p>
        <div className="flex items-center gap-1.5 mt-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A1B1C] animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A1B1C] animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A1B1C] animate-bounce" />
        </div>
      </div>
    </div>
  </div>
)}
  </div>
    </>
  );
}
