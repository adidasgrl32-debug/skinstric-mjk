"use client";

import { useEffect, useRef, useState } from "react";
import { IoClose, IoCameraOutline } from "react-icons/io5";

export default function CameraModal({ isOpen, onClose, onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [error, setError] = useState("");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let stream = null;
    setError("");
    setIsReady(false);

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError("Camera access was denied or no camera was found.");
      }
    }

    startCamera();

    // Stop camera tracks when modal closes or unmounts
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen]);

  const handleTakePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    // Mirror horizontally so the captured photo matches the live preview
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL("image/jpeg", 0.9);
    onCapture(imageDataUrl);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-lg bg-white text-[#1A1B1C] border border-[#1A1B1C] p-6 flex flex-col items-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between mb-4">
          <p className="text-xs font-semibold tracking-wider uppercase">
            POSITION YOUR FACE IN THE FRAME
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close camera"
            className="p-1 hover:opacity-70 cursor-pointer"
          >
            <IoClose className="w-6 h-6" />
          </button>
        </div>

        {/* Live Video Feed */}
        <div className="relative w-full aspect-4/3 bg-black overflow-hidden border border-gray-300 flex items-center justify-center">
          {error ? (
            <p className="text-xs text-red-500 text-center px-6">{error}</p>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onLoadedMetadata={() => setIsReady(true)}
                className="w-full h-full object-cover -scale-x-100"
              />
              {/* Subtle face alignment guide */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-60 rounded-full border-2 border-dotted border-white/70" />
              </div>
            </>
          )}
        </div>

        {/* Hidden canvas used to capture frame */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Controls */}
        <div className="w-full flex items-center justify-between mt-6">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold tracking-wider uppercase px-4 py-2 border border-[#1A1B1C] hover:bg-gray-100 cursor-pointer"
          >
            CANCEL
          </button>

          <button
            type="button"
            disabled={!isReady || !!error}
            onClick={handleTakePhoto}
            className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-5 py-2.5 bg-[#1A1B1C] text-white disabled:opacity-40 hover:opacity-90 cursor-pointer"
          >
            <IoCameraOutline className="w-4 h-4" />
            TAKE PHOTO
          </button>
        </div>
      </div>
    </div>
  );
}
