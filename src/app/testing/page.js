"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IoMdPlay } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";


export default function TestingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidText = (value) => {
    if (typeof value !== "string") return false;
    const trimmed = value.trim();
    if (trimmed.length < 2) return false;
    return /^[a-zA-ZÀ-ÿ\s'-]+$/.test(trimmed);
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    // Step 1: Validate Name before moving to Step 2
    if (step === 1) {
      if (!isValidText(name)) {
        setError("Please enter a valid name (letters only, no numbers or special characters).");
        return;
      }
      setError("");
      setStep(2);
      return;
    }

    // Step 2: Validate Location before saving & calling API
    if (step === 2 && !submitted) {
      if (!isValidText(location)) {
        setError("Please enter a valid city or location (letters only, no numbers or special characters).");
        return;
      }

      const payload = {
        name: name.trim(),
        location: location.trim(),
      };

      setIsSubmitting(true);
      setError("");

      try {
        // 1. Save user inputs to localStorage
        localStorage.setItem("skinstric_user_info", JSON.stringify(payload));

        // 2. Send to Skinstric Phase One API
      const response = await fetch("/api/phase-one", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

      const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || `API error: ${response.status}`);
        }

        // 3. Save API response to localStorage and show "THANK YOU!" state
        localStorage.setItem("skinstric_phase_one_response", JSON.stringify(data));
        setSubmitted(true);
      } catch (err) {
        console.error("Submission failed:", err);
        setError("Unable to submit right now. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Step 3 (after submitted is true): Navigate to /result when PROCEED is clicked
    if (submitted) {
      router.push("/result");
    }
  };

  return (
     <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white px-4">
      <div className="fixed top-20 left-8 text-xs font-bold uppercase tracking-wider text-[#1A1B1C]">
        TO START ANALYSIS
      </div>

   {/* Concentric Rotating/Dotted Diamonds Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Outer Diamond */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 45 }}
          animate={{
            opacity: 1,
            scale: submitted ? 1.12 : step === 2 ? 1.05 : 1,
            rotate: [45, -315],
          }}
          transition={{
            opacity: { duration: 0.8, ease: "easeOut" },
            scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 60, repeat: Infinity, ease: "linear" },
          }}
          className="w-105 h-105 md:w-140 md:h-140 border-2 border-dotted border-[#A0A4AB] absolute"
        />

        {/* Inner Diamond */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 45 }}
          animate={{
            opacity: 1,
            scale: submitted ? 1.06 : step === 2 ? 0.96 : 1,
            rotate: [45, -315],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.15, ease: "easeOut" },
            scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 45, repeat: Infinity, ease: "linear" },
          }}
          className="w-85 h-85 md:w-115 md:h-115 border-2 border-dotted border-[#A0A4AB] absolute"
        />
      </div>

      {/* Center Form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md text-center space-y-4"
      >
        <motion.p
          key={isSubmitting ? "submitting" : submitted ? "thanks" : `label-${step}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="text-2xl font-normal text-[1A1B1C] tracking-wide"
        >
          {isSubmitting ? "SUBMITTING..." : submitted ? "Thank you!" : "CLICK TO TYPE"}
        </motion.p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Introduce Yourself"
                  autoFocus
                  required
                  className="text-5xl sm:text-6xl font-normal text-center bg-transparent border-b border-black focus:outline-none appearance-none w-93 sm:w-108 pt-1 tracking-[-0.07em] leading-16 text-[#1a1B1C] z-10"
                />
              ) : (
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="your city name?"
                  autoFocus
                  required
                  className="text-5xl sm:text-6xl font-normal text-center bg-transparent border-b border-black focus:outline-none appearance-none w-100 sm:w-115 pt-1 tracking-[-0.07em] leading-16 text-[#1A1B1C] z-10"
                />
              )}

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs tracking-wide text-red-600 pt-2"
                >
                  {error}
                </motion.p>
              )}
            </motion.div>
          ) : (
            <motion.p
              key="submitted-message"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="text-lg text-gray-600"
            >
              Proceed for the next step
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      {/* Bottom-Left BACK Button */}
      <div className="absolute bottom-38.5 md:bottom-8 w-full flex justify-between md:px-9 px-13">
        {step === 2 && !submitted ? (
          <button
            type="button"
            onClick={() => {
              setError("");
              setStep(1);
            }}
            className="group inline-flex items-center gap-4 text-sm font-normal text-[#1A1B1C] cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-7.5 h-7.5">
              <div className="w-full h-full border border-solid border-black rotate-45 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute scale-[0.9] rotate-180">
                <IoMdPlay />
              </span>
            </div>
            <span>BACK</span>
          </button>
        ) : (
          <Link
            href="/"
            className="group inline-flex items-center gap-4 text-sm font-normal text-[#1A1B1C]"
          >
            <div className="relative flex items-center justify-center w-7.5 h-7.5">
              <div className="w-full h-full border border-solid border-black rotate-45 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute scale-[0.9] rotate-180">
                <IoMdPlay />
              </span>
            </div>
            <span>BACK</span>
          </Link>
        )}
      </div>

      {/* Bottom-Right PROCEED Button */}
      {((step === 1 && name.trim()) || (step === 2 && location.trim())) && (
        <div className="fixed bottom-8 right-8 z-20">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="group inline-flex items-center gap-4 text-sm font-normal text-[#1A1B1C] cursor-pointer disabled:opacity-50"
          >
            <span>PROCEED</span>
            <div className="relative flex items-center justify-center w-7.5 h-7.5">
              <div className="w-full h-full border border-solid border-black rotate-45 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute scale-[0.9]">
                <IoMdPlay />
              </span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
