import React from "react";

import d1 from "../assets/d1.png";
import d2 from "../assets/d6.svg";
import d3 from "../assets/d2.png";
import d4 from "../assets/Frame 327.png";
import d5 from "../assets/d5.png";


import c4 from "../assets/Vector 2876.svg";

import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";

const steps = [
  {
    icon: d1,
    title: "Initial Consultation",
    points:
      "Understand your goals and eligibility",
    // Distinct styles per breakpoint
    lgStyle: { top: "58%", left: "10.5%" },
    xlStyle: { top: "54%", left: "10.5%" },
    xxlStyle: { top: "53%", left: "5.5%" },
    position: "bottom",
    image: img1,
  },
  {
    icon: d2,
    title: "University & Course Matchmaking",
    points:
      "Tailored guidance based on your profile and university requirements",
    lgStyle: { top: "64%", left: "31%" },
    xlStyle: { top: "62%", left: "30.5%" },
    xxlStyle: { top: "56%", left: "31.5%" },
    position: "top",
    image: img2,
  },
  {
    icon: d3,
    title: "Application Submission",
    points:
      "Handling paperwork and deadline",
    lgStyle: { top: "47%", left: "54%" },
    xlStyle: { top: "42%", left: "53%" },
    xxlStyle: { top: "37%", left: "55%" },
    position: "bottom",
    image: img3,
  },
  {
    icon: d4,
    title: "Visa Filing & Support",
    points:
      "Assistance with financials, documents, and embassy processes.",
    lgStyle: { top: "53%", left: "72%" },
    xlStyle: { top: "48%", left: "72%" },
    xxlStyle: { top: "44%", left: "81%" },
    position: "top",
    image: img4,
  },
  {
    icon: d5,
    title: "Pre-Departure Support",
    points:
      "Orientation on travel, accommodation, and life abroad.",
    lgStyle: { top: "37%", left: "93%" },
    xlStyle: { top: "28.8%", left: "93%" },
    xxlStyle: { top: "22.8%", left: "108%" },
    position: "bottom",
    image: img5,
  },
];

const Application1 = () => {
  return (
    <section className="relative min-h-screen mb-[-40px] w-full overflow-hidden bg-white py-10 sm:py-12 md:py-14 lg:h-[600px] lg:min-h-0 lg:py-0 xl:h-[680px] 2xl:h-[880px]">
      <div className="relative mx-auto h-full w-full max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-6 xl:px-[54px]">
        {/* Header Section */}
        <div className="relative z-30 lg:absolute lg:left-6 lg:top-4 xl:left-[54px] xl:top-[30px]">
          <p
            className="m-0 mt-4 text-[24px] leading-[1.15] text-[#26839A] sm:text-[26px] md:text-[28px] lg:text-[24px] xl:text-[40px] 2xl:text-[46px]"
            
          >
            Our Approach for
          </p>
          <h2
            className="m-0 mt-1 text-[30px] font-bold leading-[1.05] text-[#5B9E7D] sm:text-[34px] md:text-[40px] lg:text-[34px] xl:text-[60px] 2xl:text-[68px]"
            
          >
            Every Student Visa
          </h2>
          <p className="mt-3 w-full max-w-[390px] text-left text-[14px] leading-[1.4] text-slate-600 sm:text-[15px] md:max-w-[480px] md:text-[16px] lg:max-w-[310px] lg:text-[12px] xl:mt-4 xl:max-w-[470px] xl:text-[15px] 2xl:max-w-[520px] 2xl:text-[16px]">
           We carefully understand the requirements of each student and do a step-by-step, structured visa processing.
          </p>
        </div>

        {/* Timeline Desktop Container */}
        <div className="absolute inset-x-0 top-0 hidden h-full lg:block lg:mt-[-80px] xl:mt-[-38px]">
          <img
            src={c4}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[58%] z-0 w-screen max-w-none -translate-x-1/2 -translate-y-1/2 object-cover lg:top-1/2 xl:mt-[-40px] 2xl:mt-[-90px]"
          />

          {steps.map((item, index) => (
            <React.Fragment key={index}>
              {/* LG View Node */}
              <div
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2 lg:block xl:hidden"
                style={item.lgStyle}
              >
                <StepContent item={item} isXl={false} />
              </div>

              {/* XL View Node */}
              <div
                className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 xl:block 2xl:hidden"
                style={item.xlStyle}
              >
                <StepContent item={item} isXl={true} />
              </div>

              {/* 2XL View Node */}
              <div
                className="absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 2xl:block"
                style={item.xxlStyle}
              >
                <StepContent item={item} isXl={true} />
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Mobile View */}
        <div className="mt-8 block lg:hidden">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:gap-6">
            {steps.map((item, index) => (
              <div
                key={index}
                className="relative flex gap-4 overflow-hidden rounded-2xl border border-[#DCEDEA] bg-white p-4 shadow-sm sm:p-5 md:p-6"
              >
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-[90px] w-[90px] -translate-y-1/2 object-contain opacity-[0.08]"
                />
                <div className="relative z-10 flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4FBF7] sm:h-14 sm:w-14 md:h-16 md:w-16">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-[22px] w-[22px] object-contain md:h-[26px] md:w-[26px]"
                    />
                  </div>
                </div>
                <div className="relative z-10 min-w-0 flex-1">
                  <h3
                    className="text-[17px] font-semibold leading-tight text-[#4F6670] sm:text-[18px] md:text-[20px]"
                    
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.45] text-[#26839A] sm:text-[14px] md:text-[15px]">
                    {item.points}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Extracted Component to keep code DRY across LG & XL wrappers
const StepContent = ({ item, isXl }) => (
  <>
    <div
      className={`relative z-20 flex items-center justify-center rounded-[8px] border border-[#E5EEF0] bg-white shadow-[0px_3px_10px_rgba(0,0,0,0.10)] ${isXl ? "h-[42px] w-[42px] 2xl:h-[48px] 2xl:w-[48px]" : "h-[34px] w-[34px]"}`}
    >
      <img
        src={item.icon}
        alt={item.title}
        className={`object-contain ${isXl ? "h-[25px] w-[25px] 2xl:h-[29px] 2xl:w-[29px]" : "h-[15px] w-[15px]"}`}
      />
    </div>

    <div
      className={`absolute left-1/2 z-20 -translate-x-1/2 text-center ${
        item.position === "bottom"
          ? isXl
            ? "top-[52px] w-[165px] 2xl:top-[60px] 2xl:w-[190px]"
            : "top-[40px] w-[135px]"
          : isXl
            ? "bottom-[56px] w-[175px] 2xl:bottom-[64px] 2xl:w-[200px]"
            : "bottom-[42px] w-[135px]"
      }`}
    >
      <img
        src={item.image}
        alt=""
        className="pointer-events-none absolute left-1/2 top-[-6px] h-[90px] w-[30px] -translate-x-1/2 opacity-100 2xl:h-[100px] 2xl:w-[34px]"
      />

      <div className="relative z-10">
        <h3
          className={`font-semibold text-[#4F6670] ${isXl ? "mb-2 text-[15px] 2xl:text-[16px]" : "mb-1 text-[10.5px]"}`}
          
        >
          {item.title}
        </h3>
        <p
          className={`m-0 font-medium text-[#26839A] ${isXl ? "text-[13px] leading-[1.35] 2xl:text-[14px]" : "text-[9px] leading-[1.25]"}`}
        >
          {item.points}
        </p>
      </div>
    </div>
  </>
);

export default Application1;
