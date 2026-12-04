"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IoApertureOutline } from "react-icons/io5";
import { IoMdPlay } from "react-icons/io";
import { FaRegImage } from "react-icons/fa";
import AnimatedDiamonds from "../components/AnimatedDiamonds";
import CameraModal from "../components/CameraModal";

export default function ResultPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [hoveredSide, setHoveredSide] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
        setError("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProceed = async () => {
    if (!previewUrl || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      localStorage.setItem("skinstricImage", previewUrl);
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

      localStorage.setItem("skinstricPhaseTwoResult", JSON.stringify(result));
      router.push("/select");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <div className="pt-16">
      <div className="min-h-[92vh] flex flex-col bg-white text-[#1A1B1C] relative md:pt-16 justify-center overflow-hidden">
        {/* Top-left heading */}
        <div className="absolute top-2 left-9 md:left-8 text-left">
          <p className="font-semibold text-xs md:text-sm">TO START ANALYSIS</p>
        </div>

        {/* Center two-option stage */}
        <div className="flex-[0.4] md:flex-1 flex flex-col md:flex-row items-center xl:justify-center relative mb-0 md:mb-30 -space-y-5 md:space-y-0">
          {/* LEFT OPTION: Scan Face */}
          <div
            onMouseEnter={() => setHoveredSide("camera")}
            onMouseLeave={() => setHoveredSide(null)}
            className="relative md:absolute md:left-[55%] lg:left-[50%] xl:left-[40%] translate-y-[-1%] md:translate-y-0 md:-translate-x-full flex flex-col items-center justify-center"
          >
            <div className="w-67.5 h-67.5 md:w-120.5 md:h-120.5" />

            <AnimatedDiamonds isHovered={hoveredSide === "camera"} />

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <button
                type="button"
                aria-label="Camera Icon"
                disabled={isSubmitting}
                onClick={() => setIsCameraOpen(true)}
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
          <div className="text-center mb-4 px-4">
            {isSubmitting && (
              <p className="text-xs md:text-sm font-semibold tracking-wider uppercase animate-pulse">
                PREPARING YOUR ANALYSIS...
              </p>
            )}
            {error && (
              <p className="text-xs md:text-sm text-red-600 font-medium">
                {error}
              </p>
            )}
          </div>
        )}

        {/* Bottom Navigation: BACK & PROCEED */}
        <div className="pt-4 md:pt-0 pb-8 bg-white sticky md:static bottom-30.5 mb-0 md:mb-0">
          <div className="absolute bottom-8 w-full flex justify-between md:px-9 px-13">
            <a className="relative" aria-label="Back" href="/testing">
              <div>
                <div className="relative w-12 h-12 flex items-center justify-center border border-[#1A1B1C] rotate-45 scale-[1] sm:hidden">
                  <span className="-rotate-45 text-xs font-semibold sm:hidden">BACK</span>
                </div>
                <div className="group hidden sm:flex flex-row relative justify-center items-center">
                  <div className="w-12 h-12 hidden sm:flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                  <span className="absolute left-3.75 bottom-3.25 scale-[0.9] rotate-180 hidden sm:block group-hover:scale-[0.92] ease duration-300">
                    <IoMdPlay />
                  </span>
                  <span className="text-sm font-semibold hidden sm:block ml-6">BACK</span>
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={handleProceed}
              disabled={isSubmitting}
              className={`${previewUrl ? "block" : "hidden"} cursor-pointer disabled:opacity-50`}
              >
              {/* Mobile diamond */}
              <div className="w-12 h-12 flex items-center justify-center border border- [#1A1B1C] rotate-45 scale-[1] sm:hidden">
                <span className="-rotate-45 text-xs font-semibold">
                  {isSubmitting ? "..." : "PROCEED"}
                </span>
              </div>

              {/* Desktop label + diamond + arrow */}
              <div className="group hidden sm:flex flex-row relative justify-center items-center">
                <span className="text-sm font-semibold mr-5">
                  {isSubmitting ? "ANALYZING..." : "PROCEED"}
                </span>
              <div className="w-12 h-12 flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                <span className="absolute right-3.75 bottom-3.25 scale-[0.9] group-hover:scale-[0.92] ease duration-300">
                <IoMdPlay />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Live Webcam Modal */}
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={(capturedImage) => setPreviewUrl(capturedImage)}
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
    </>
  );
}
