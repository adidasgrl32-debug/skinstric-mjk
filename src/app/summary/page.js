"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

function sortCategoryEntries(categoryObj = {}) {
  return Object.entries(categoryObj)
    .map(([label, score]) => ({
      label,
      percentage: Math.round(Number(score) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

export default function SummaryPage() {
  const router = useRouter();
  const [demographics, setDemographics] = useState(null);
  const [activeCategory, setActiveCategory] = useState("race");
  const [selectedValues, setSelectedValues] = useState({
    race: "",
    age: "",
    gender: "",
  });
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    let parsedData = null;

    try {
      const isSelfie = localStorage.getItem("skinstricIsSelfie") === "true";
      const stored = localStorage.getItem("skinstricPhaseTwoResult");

    if (isSelfie && stored) {
      const json = JSON.parse(stored);
      const candidate = json?.data || json;

    if (candidate?.race && candidate?.age && candidate?.gender) {
      parsedData = candidate;
    }
    }
    } catch (err) {
      console.error("Failed to parse summary data:", err);
      parsedData = null;
    }

    if (!parsedData) {
      setDemographics(null);
      return;
    }

    const formatted = {
      race: sortCategoryEntries(parsedData.race),
      age: sortCategoryEntries(parsedData.age),
      gender: sortCategoryEntries(parsedData.gender),
    };

    setDemographics(formatted);
    setSelectedValues({
      race: formatted.race[0]?.label || "",
      age: formatted.age[0]?.label || "",
      gender: formatted.gender[0]?.label || "",
    });
  }, []);

  if (!demographics) {
    return (
      <div className="pt-16 min-h-screen flex flex-col items-center justify-center bg-white text-[#1A1B1C] px-6 text-center">
        <p className="text-xs md:text-sm font-semibold tracking-wider uppercase mb-2">
          SELFIE REQUIRED
        </p>
        <p className="text-sm text-gray-600 mb-6">
          Take a selfie on the analysis page to unlock your demographic summary.
        </p>
        <button
          type="button"
          onClick={() => router.push("/result")}
          className="border border-[#1A1B1C] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#1A1B1C] hover:text-white transition cursor-pointer"
        >
          GO TO CAMERA
        </button>
      </div>
    );
  }

  const activeList = demographics[activeCategory] || [];
  const currentSelectedLabel = selectedValues[activeCategory];
  const currentItem =
    activeList.find((item) => item.label === currentSelectedLabel) ||
    activeList[0];

  const activePercentage = currentItem?.percentage ?? 0;

  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (activePercentage / 100) * circumference;

  const handleSelectOption = (label) => {
    setSelectedValues((prev) => ({
      ...prev,
      [activeCategory]: label,
    }));
    setSavedBanner(false);
  };

  const handleReset = () => {
    setSelectedValues({
      race: demographics.race[0]?.label || "",
      age: demographics.age[0]?.label || "",
      gender: demographics.gender[0]?.label || "",
    });
    setSavedBanner(false);
  };

  const handleConfirm = () => {
    localStorage.setItem(
      "skinstricConfirmedDemographics",
      JSON.stringify(selectedValues)
    );
    setSavedBanner(true);
  };

  return (
    <div className="pt-16 min-h-screen flex flex-col justify-between bg-white text-[#1A1B1C]">
      <div className="px-6 md:px-8 pt-4">
        <p className="text-xs md:text-sm font-semibold tracking-wider uppercase">
          A.I. ANALYSIS
        </p>
        <h1 className="text-3xl md:text-5xl font-normal tracking-tight uppercase mt-1">
          DEMOGRAPHICS
        </h1>
        <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">
          PREDICTED RACE &amp; AGE
        </p>
      </div>

      {/* Main 3-Column Interactive Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 md:px-8 my-6">
        {/* LEFT COLUMN: Category Selector Cards (Race / Age / Gender) */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          {[
            { key: "race", title: "RACE", value: selectedValues.race },
            { key: "age", title: "AGE", value: selectedValues.age },
            { key: "gender", title: "SEX", value: selectedValues.gender },
          ].map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategory(tab.key)}
                className={`w-full text-left p-4 border-t border-[#1A1B1C] transition-colors cursor-pointer flex flex-col justify-between min-h-24 ${
                  isActive
                    ? "bg-[#1A1B1C] text-white"
                    : "bg-[#F3F4F6] text-[#1A1B1C] hover:bg-gray-200"
                }`}
              >
                <span className="text-sm font-semibold uppercase tracking-wide">
                  {tab.value || "—"}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-wider mt-4 ${
                    isActive ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  {tab.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* CENTER COLUMN: Selected Label + Animated Circular Progress Ring */}
        <div className="lg:col-span-6 bg-[#F3F4F6] border-t border-[#1A1B1C] p-6 md:p-8 flex flex-col justify-between min-h-95">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl md:text-3xl font-normal capitalize">
              {currentItem?.label}
            </h2>
          </div>

          {/* Circular Confidence Ring */}
          <div className="relative flex items-center justify-center my-auto py-4">
            <svg
              className="w-64 h-64 md:w-80 md:h-80 -rotate-90"
              viewBox="0 0 320 320"
            >
              {/* Background Track */}
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke="#D1D5DB"
                strokeWidth="4"
              />
              {/* Active Confidence Arc */}
              <circle
                cx="160"
                cy="160"
                r={radius}
                fill="none"
                stroke="#1A1B1C"
                strokeWidth="4"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            </svg>

            {/* Center Percentage Readout */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl md:text-5xl font-normal tracking-tight">
                {activePercentage}
                <span className="text-xl align-top ml-0.5">%</span>
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Ranked A.I. Confidence Breakdown List */}
        <div className="lg:col-span-3 bg-[#F3F4F6] border-t border-[#1A1B1C] p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider pb-3 border-b border-gray-300">
              <span>{activeCategory === "gender" ? "SEX" : activeCategory}</span>
              <span>A.I. CONFIDENCE</span>
            </div>

            <div className="mt-2 flex flex-col gap-1">
              {activeList.map((item) => {
                const isSelected = item.label === currentSelectedLabel;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectOption(item.label)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-xs md:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#1A1B1C] text-white font-medium"
                        : "hover:bg-gray-200 text-[#1A1B1C]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 capitalize">
                      {/* Diamond Radio Indicator */}
                      <span
                        className={`w-2.5 h-2.5 rotate-45 border flex items-center justify-center ${
                          isSelected ? "border-white" : "border-[#1A1B1C]"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-1 h-1 bg-white block" />
                        )}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    <span>{item.percentage}%</span>
                  </button>
                );
              })}
            </div>
          </div>

          {savedBanner && (
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700 mt-4 text-center">
              Demographics Confirmed &amp; Saved
            </p>
          )}
        </div>
      </div>

      {/* Bottom Controls: BACK, Helper Note, RESET & CONFIRM / HOME */}
      <div className="pb-8 px-6 md:px-9 bg-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: BACK Button */}
          <a
            href="/select"
            aria-label="Back"
            className="flex items-center gap-3"
          >
            <span className="relative w-12 h-12 flex items-center justify-center border border-[#1A1B1C] rotate-45">
              <span className="-rotate-45 text-xs font-semibold">BACK</span>
            </span>
          </a>

          <p className="text-xs text-gray-500 tracking-wider text-center">
            {savedBanner
              ? "Your selection has been saved."
              : "If A.I. estimate is wrong, select the correct one."}
          </p>

          <div className="flex items-center gap-3">
           {savedBanner ? (
              <button
                type="button"
                onClick={() => router.push("/")}
                aria-label="Home"
                className="flex items-center gap-3 cursor-pointer group"
              >
                <span className="relative w-12 h-12 flex items-center justify-center border border-[#1A1B1C] rotate-45 group-hover:bg-[#1A1B1C] group-hover:text-white transition-colors">
                  <span className="-rotate-45 text-xs font-semibold">HOME</span>
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-[#1A1B1C] hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#1A1B1C] text-white hover:bg-black transition-colors cursor-pointer"
                >
                  Confirm
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
