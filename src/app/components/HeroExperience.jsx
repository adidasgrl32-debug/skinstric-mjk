"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { IoMdPlay } from "react-icons/io";

export default function HeroExperience() {
  const [hoveredSide, setHoveredSide] = useState(null); 
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);

  const getHeadingX = () => {
    if (hoveredSide === "left" || isDiscoverOpen) return "22vw";
    if (hoveredSide === "right") return "-22vw";
    return "0vw";
  };

  const hideLeftSection = hoveredSide === "right";
  const hideRightSection = hoveredSide === "left" || isDiscoverOpen;

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white">
      {/* MOBILE NESTED DIAMONDS */}
      <div className="lg:hidden absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-90 h-90 sm:w-110 sm:h-110 border border-dotted border-[#A0A4AB] rotate-45 absolute" />
        <div className="w-72.5 h-72.5 sm:w-90 sm:h-90 border border-dotted border-[#A0A4AB] rotate-45 absolute" />
      </div>

      {/* MAIN HEADING */}
      <motion.div
        id="main-heading"
        initial={false}
        animate={{ x: getHeadingX() }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="relative z-10 text-center pointer-events-none"
      >
        <h1 className="text-[60px] text-[#1A1B1C] lg:text-[100px] font-inter font-normal tracking-tighter leading-none">
          Sophisticated
          <br />
          <span className="block text-[#1A1B1C]">skincare</span>
        </h1>
      </motion.div>

      {/* MOBILE COPY & CTA */}
      <p className="z-10 block lg:hidden w-[30ch] mt-4 text-[16px] font-semibold text-center text-[#1a1b1c83]">
        Skinstric developed an A.I. that creates a highly-personalized routine tailored to what your skin needs.
      </p>
      <div className="z-10 mt-6 lg:hidden">
        <Link
          href="/testing"
          className="group relative flex items-center gap-4 hover:scale-105 transition-transform duration-300"
        >
          <span className="text-[12px] font-bold">ENTER EXPERIENCE</span>
          <div className="relative flex items-center justify-center w-6 h-6">
            <div className="w-full h-full border border-solid border-black rotate-45" />
            <span className="absolute scale-[0.55]">
              <IoMdPlay />
            </span>
          </div>
        </Link>
      </div>

      {/* DESKTOP BOTTOM-LEFT COPY */}
      <div className="hidden lg:block fixed bottom-8 left-8 font-normal text-sm text-[#1A1B1C] space-y-3 uppercase z-10">
        <p>
          Skinstric developed an A.I. that creates a
          <br />
          highly-personalized routine tailored to
          <br />
          what your skin needs.
        </p>
      </div>

      {/* DESKTOP LEFT SECTION (DISCOVER A.I.) */}
      <motion.div
        id="left-section"
        initial={false}
        animate={{ opacity: hideLeftSection ? 0 : 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`hidden lg:block fixed -left-62.5 top-1/2 -translate-y-1/2 w-125 h-125 z-20 ${
          hideLeftSection ? "pointer-events-none" : ""
        }`}
      >
        <div className="relative w-full h-full">
          <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 absolute inset-0 pointer-events-none" />
          <button
            id="discover-button"
            type="button"
            onMouseEnter={() => setHoveredSide("left")}
            onMouseLeave={() => setHoveredSide(null)}
            onClick={() => setIsDiscoverOpen((prev) => !prev)}
            className="group inline-flex items-center justify-center gap-4 whitespace-nowrap text-sm font-normal text-[#1A1B1C] cursor-pointer h-9 absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 px-3 py-1"
          >
            <div className="relative flex items-center justify-center w-7.5 h-7.5">
              <div className="w-full h-full border border-solid border-black rotate-45 group-hover:scale-110 transition-transform duration-300" />
              <span
                className={`absolute scale-[0.9] transition-transform duration-300 ${
                  isDiscoverOpen ? "rotate-0" : "rotate-180"
                }`}
              >
                <IoMdPlay />
              </span>
            </div>
            <span>{isDiscoverOpen ? "BACK" : "DISCOVER A.I."}</span>
          </button>
        </div>
      </motion.div>

      {/* DESKTOP RIGHT SECTION (TAKE TEST -> /testing) */}
      <motion.div
        id="right-section"
        initial={false}
        animate={{ opacity: hideRightSection ? 0 : 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`hidden lg:block fixed -right-62.5 top-1/2 -translate-y-1/2 w-125 h-125 z-20 ${
          hideRightSection ? "pointer-events-none" : ""
        }`}
      >
        <div className="relative w-full h-full">
          <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 absolute inset-0 pointer-events-none" />
          <Link
            href="/testing"
            id="take-test-button"
            onMouseEnter={() => setHoveredSide("right")}
            onMouseLeave={() => setHoveredSide(null)}
            className="group inline-flex items-center justify-center gap-4 whitespace-nowrap text-sm font-normal text-[#1A1B1C] cursor-pointer h-9 absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 px-3 py-1"
          >
            <span>TAKE TEST</span>
            <div className="relative flex items-center justify-center w-7.5 h-7.5">
              <div className="w-full h-full border border-solid border-black rotate-45 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute scale-[0.9] group-hover:scale-105 transition-transform duration-300">
                <IoMdPlay />
              </span>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
