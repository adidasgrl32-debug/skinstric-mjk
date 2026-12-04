"use client";

import { useState } from "react";
import { IoMdPlay } from "react-icons/io";

export default function SelectPage() {
  const [hoveredTile, setHoveredTile] = useState(null);

  return (
    <div className="pt-16 min-h-screen flex flex-col justify-between bg-white text-[#1A1B1C] relative overflow-hidden">
      {/* Top-Left Heading */}
      <div className="px-8 pt-4 text-left">
        <h1 className="text-base font-semibold leading-6 tracking-tight uppercase">
          A.I. ANALYSIS
        </h1>
        <p className="text-xs md:text-sm mt-1 text-gray-600 uppercase leading-5">
          A.I. has estimated the following.
          <br />
          Fix estimated information if needed.
        </p>
      </div>

      {/* Center 4-Diamond Cluster */}
      <div className="flex-1 flex flex-col items-center justify-center my-auto">
        <div className="relative flex items-center justify-center">
          {/* Hover-Reactive Dotted Diamond Outlines */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className={`absolute w-85 h-85 border border-dotted border-gray-400 rotate-45 transition-all duration-500 ${
                hoveredTile ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            />
            <div
              className={`absolute w-96.25 h-96.25 border border-dotted border-gray-300 rotate-45 transition-all duration-500 ${
                hoveredTile ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            />
            <div
              className={`absolute w-107.5 h-107.5 border border-dotted border-gray-200 rotate-45 transition-all duration-500 ${
                hoveredTile ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            />
          </div>

          {/* 3x3 Grid Forming the 4-Diamond Cross */}
          <div className="relative z-10 grid grid-cols-3 grid-rows-3 gap-0">
            {/* TOP: Demographics */}
            <div className="flex items-center justify-center row-start-1 col-start-2">
              <a
                href="/summary"
                onMouseEnter={() => setHoveredTile("demographics")}
                onMouseLeave={() => setHoveredTile(null)}
              >
                <button
                  type="button"
                  className="w-[153.88px] h-[153.88px] bg-[#E8E9EB] hover:bg-gray-300 transform rotate-45 flex items-center justify-center -m-5 cursor-pointer font-semibold text-xs md:text-sm leading-5 tracking-tight uppercase hover:scale-[1.05] transition-all duration-300"
                >
                  <span className="transform -rotate-45 text-center">
                    Demographics
                  </span>
                </button>
              </a>
            </div>

            {/* LEFT: Cosmetic Concerns */}
            <div
              onMouseEnter={() => setHoveredTile("cosmetic")}
              onMouseLeave={() => setHoveredTile(null)}
              className="flex items-center justify-center row-start-2 col-start-1"
            >
              <button
                type="button"
                className="w-[153.88px] h-[153.88px] bg-[#F3F4F6] hover:bg-gray-200 transform rotate-45 flex items-center justify-center -m-5 font-semibold text-xs md:text-sm leading-5 tracking-tight uppercase cursor-not-allowed transition-colors duration-300"
              >
                <span className="transform -rotate-45 text-center">
                  Cosmetic
                  <br />
                  Concerns
                </span>
              </button>
            </div>

            {/* RIGHT: Skin Type Details */}
            <div
              onMouseEnter={() => setHoveredTile("skintype")}
              onMouseLeave={() => setHoveredTile(null)}
              className="flex items-center justify-center row-start-2 col-start-3"
            >
              <button
                type="button"
                className="w-[153.88px] h-[153.88px] bg-[#F3F4F6] hover:bg-gray-200 transform rotate-45 flex items-center justify-center -m-5 font-semibold text-xs md:text-sm leading-5 tracking-tight uppercase cursor-not-allowed transition-colors duration-300"
              >
                <span className="transform -rotate-45 text-center">
                  Skin Type Details
                </span>
              </button>
            </div>

            {/* BOTTOM: Weather */}
            <div
              onMouseEnter={() => setHoveredTile("weather")}
              onMouseLeave={() => setHoveredTile(null)}
              className="flex items-center justify-center row-start-3 col-start-2"
            >
              <button
                type="button"
                className="w-[153.88px] h-[153.88px] bg-[#F3F4F6] hover:bg-gray-200 transform rotate-45 flex items-center justify-center -m-5 font-semibold text-xs md:text-sm leading-5 tracking-tight uppercase cursor-not-allowed transition-colors duration-300"
              >
                <span className="transform -rotate-45 text-center">
                  Weather
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation: BACK & GET SUMMARY */}
      <div className="pb-8 bg-white">
        <div className="flex justify-between max-w-full mx-auto px-13 md:px-9">
          <a href="/result">
            <div>
              <div className="relative w-12 h-12 flex items-center justify-center border border-[#1A1B1C] rotate-45 scale-[1] sm:hidden">
                <span className="-rotate-45 text-xs font-semibold sm:hidden">
                  BACK
                </span>
              </div>
              <div className="group hidden sm:flex flex-row relative justify-center items-center">
                <div className="w-12 h-12 hidden sm:flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                <span className="absolute left-3.75 bottom-3.25 scale-[0.9] rotate-180 hidden sm:block group-hover:scale-[0.92] ease duration-300">
                  <IoMdPlay />
                </span>
                <span className="text-sm font-semibold hidden sm:block ml-6">
                  BACK
                </span>
              </div>
            </div>
          </a>

          <a href="/summary">
            <div>
              <div className="w-12 h-12 flex items-center justify-center border border-[#1A1B1C] rotate-45 scale-[1] sm:hidden">
                <span className="-rotate-45 text-xs font-semibold sm:hidden">
                  SUM
                </span>
              </div>
              <div className="group hidden sm:flex flex-row relative justify-center items-center">
                <span className="text-sm font-semibold hidden sm:block mr-5">
                  GET SUMMARY
                </span>
                <div className="w-12 h-12 hidden sm:flex justify-center border border-[#1A1B1C] rotate-45 scale-[0.85] group-hover:scale-[0.92] ease duration-300" />
                <span className="absolute right-3.75 bottom-3.25 scale-[0.9] hidden sm:block group-hover:scale-[0.92] ease duration-300">
                  <IoMdPlay />
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
