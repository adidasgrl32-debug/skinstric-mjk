"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IoMdPlay } from "react-icons/io";
import { IoCameraOutline, IoCameraReverseOutline } from "react-icons/io5";

export default function SelfieModal({
  isOpen = true,
  initialFacingMode = "user",
  onClose,
  onCapture,
}) {
  const router = useRouter();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // 2. Track active camera lens ("user" = front selfie, "environment" = back camera)
  const [facingMode, setFacingMode] = useState(initialFacingMode);
  const [capturedImage, setCapturedImage] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isFrontCamera = facingMode === "user";

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  // Sync lens if modal opens with a specific mode
  useEffect(() => {
    if (isOpen) {
      setFacingMode(initialFacingMode);
    }
  }, [isOpen, initialFacingMode]);

  // 3. Pass facingMode into getUserMedia & dependency array
  useEffect(() => {
    if (!isOpen || capturedImage) return;

    let isMounted = true;

    async function startCamera() {
      stopCamera();
      try {
        setError("");
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Webcam access error:", err);
        if (isMounted) {
          setError("Camera access denied or unavailable. Please allow camera permissions.");
        }
      }
    }

    startCamera();

    return () => {
      isMounted = false;
      stopCamera();
    };
  }, [isOpen, capturedImage, facingMode]);

  // Reset captured state whenever the modal closes
  useEffect(() => {
    if (!isOpen) {
      setCapturedImage(null);
      setError("");
      setIsLoading(false);
    }
  }, [isOpen]);

  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  const handleTakePicture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;

  const ctx = canvas.getContext("2d");
    ctx.save();

    // 4. Only mirror the image when using the front selfie camera
    if (isFrontCamera) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.restore();

  const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    setCapturedImage(dataUrl);
    stopCamera();
  };

  const handleRetake = () => {
    setError("");
    setCapturedImage(null);
  };

  const handleUsePhoto = async () => {
    if (!capturedImage || isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      localStorage.setItem("skinstricIsSelfie", "true");
      try {
        localStorage.setItem("skinstricImage", capturedImage);
      } catch (storageErr) {
        console.warn("Could not store image in localStorage:", storageErr);
      }

      if (typeof onCapture === "function") {
        await onCapture(capturedImage);
        setIsLoading(false);
        return;
      }

  const base64Image = capturedImage.includes(",")
        ? capturedImage.split(",")[1]
        : capturedImage;

  const response = await fetch("/api/phase-two", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: base64Image }),
      });

  const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error || "Failed to analyze photo.");
      }

    localStorage.setItem("skinstricPhaseTwoResult", JSON.stringify(result));
      router.push("/select");
    } catch (err) {
      console.error("Use photo error:", err);
      setError(err.message || "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  const handleBack = (e) => {
    stopCamera();
    if (typeof onClose === "function") {
      e.preventDefault();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-9999 h-screen w-screen bg-black">
      <div className="relative h-full w-full overflow-hidden bg-gray-900">
        {/* Background Layer: Live Video or Captured Preview */}
        <div className="pointer-events-none absolute inset-0 z-10">
          {error && !capturedImage ? (
            <div className="flex h-full w-full items-center justify-center px-6 text-center text-sm text-[#FCFCFC]">
              <p>{error}</p>
            </div>
          ) : !capturedImage ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${isFrontCamera ? "-scale-x-100" : ""}`}
            />
          ) : (
            <img
              src={capturedImage}
              alt="Captured Selfie"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </div>

      {/* Top-Right Flip Camera Button (Live State) */}
        {!capturedImage && !error && (
          <button
            type="button"
            onClick={handleFlipCamera}
            aria-label="Flip Camera"
            className="absolute right-8 top-8 z-40 flex cursor-pointer items-center gap-2.5 border border-[#FCFCFC]/70 bg-black/50 px-3.5 py-2 text-xs font-semibold tracking-wider text-[#FCFCFC] backdrop-blur-sm transition hover:border-[#FCFCFC] hover:bg-[#FCFCFC] hover:text-black"
          >
            <IoCameraReverseOutline className="h-5 w-5" />
            <span className="hidden sm:inline">FLIP CAMERA</span>
          </button>
        )}

        {/* Take Picture Button (Live State) */}
          {!capturedImage && !error && (
            <button
               type="button"
                onClick={handleTakePicture}
                aria-label="Take Picture"
                className="absolute right-8 top-1/2 z-40 flex -translate-y-1/2 transform cursor-pointer items-center space-x-3"
             >
              <span className="hidden text-sm font-semibold leading-3.5 tracking-tight text-[#FCFCFC] sm:block">
                TAKE PICTURE
              </span>
            <div className="transform duration-300 ease-in-out hover:scale-105">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-white p-1">
                 <div className="flex h-full w-full items-center justify-center rounded-full border border-gray-400 bg-white">
                  <IoCameraOutline className="h-7 w-7 text-gray-400" />
                 </div>
              </div>
            </div>
            </button>
          )}

        {/* Retake / Use Photo Actions (Preview State) */}
        {capturedImage && (
          <div className="absolute inset-x-0 top-24 z-40 flex flex-col items-center space-y-4 px-4">
            <p className="text-sm font-semibold tracking-wider text-[#FCFCFC] drop-shadow">
              GREAT SHOT!
            </p>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={handleRetake}
                disabled={isLoading}
                className="cursor-pointer border border-[#FCFCFC] bg-black/70 px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FCFCFC] transition hover:bg-[#FCFCFC] hover:text-black disabled:opacity-50"
              >
                RETAKE
              </button>
              <button
                type="button"
                onClick={handleUsePhoto}
                disabled={isLoading}
                className="cursor-pointer bg-[#FCFCFC] px-6 py-2.5 text-xs font-semibold tracking-wider text-black transition hover:bg-gray-200 disabled:opacity-50"
              >
                {isLoading ? "PROCESSING..." : "USE PHOTO"}
              </button>
            </div>
            {error && (
              <p className="rounded bg-black/70 px-3 py-1 text-xs text-red-400">
                {error}
              </p>
            )}
          </div>
        )}

        {/* Guidelines Footer */}
        <div className="pointer-events-none absolute bottom-30 left-0 right-0 z-20 text-center sm:bottom-40">
          <p className="mb-2 text-sm font-normal leading-6 text-[#FCFCFC]">
            TO GET BETTER RESULTS MAKE SURE TO HAVE
          </p>
          <div className="flex justify-center space-x-8 text-xs leading-6 text-[#FCFCFC]">
            <p>◇ NEUTRAL EXPRESSION</p>
            <p>◇ FRONTAL POSE</p>
            <p>◇ ADEQUATE LIGHTING</p>
          </div>
        </div>

        {/* Bottom-Left Back Button */}
        <div className="absolute bottom-60 left-8 z-40 md:bottom-8">
          <a href="/result" onClick={handleBack} className="cursor-pointer">
            <div>
              <div className="relative flex h-12 w-12 rotate-45 scale-[1] items-center justify-center border border-[#FCFCFC] sm:hidden">
                <span className="-rotate-45 text-xs font-semibold text-[#FCFCFC] sm:hidden">
                  BACK
                </span>
              </div>

              <div className="group relative hidden flex-row items-center justify-center sm:flex">
                <div className="hidden h-12 w-12 rotate-45 scale-[0.85] justify-center border border-[#FCFCFC] duration-300 ease-in-out group-hover:scale-[0.92] sm:flex" />
                <span className="absolute bottom-3.25 left-3.75 hidden rotate-180 scale-[0.9] text-[#FCFCFC] duration-300 ease-in-out group-hover:scale-[0.92] sm:block">
                  <IoMdPlay />
                </span>
                <span className="ml-6 hidden text-sm font-semibold text-[#FCFCFC] sm:block">
                  BACK
                </span>
              </div>
            </div>
          </a>
        </div>

        {/* Hidden Canvas for Frame Capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
