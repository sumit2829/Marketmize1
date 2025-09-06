"use client";
import Image from "next/image";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 to-white py-12 px-6 flex flex-col gap-16 items-center justify-center">
      {/* === CARD 1: Strategic Marketing === */}
      <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full">
        {/* Left Chart Image */}
        <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-2xl p-4 shadow-inner">
            <div className="relative w-72 h-72">
              <Image
                src="/chart.png"
                alt="Chart"
                fill
                className="object-contain rounded-xl"
                priority
              />
            </div>
            <div className="flex justify-between mt-2 text-sm px-2">
              <div className="text-black font-semibold">
                7382
                <div className="text-xs text-gray-600">Net Orders</div>
              </div>
              <div className="text-gray-400 font-semibold">
                $74,460
                <div className="text-xs text-gray-400">Revenue</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="mt-6 md:mt-0 md:ml-10 flex flex-col justify-center">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            ADS • ADS • ADS
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Strategic Marketing
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            Ready to give your brand the spotlight it deserves? Dive into our
            Paid Ads extravaganza and let your message shine in the digital
            universe!
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Facebook Ads
            </button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Google Ads
            </button>
          </div>
        </div>
      </div>

      {/* === CARD 2: Eye-catchy Designs === */}
      <div className="flex flex-col md:flex-row-reverse bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full h-100 ">
        {/* Left Content */}
        <div className="mt-6 md:mr-120  flex flex-col ">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            DESIGN • DESIGN • DESIGN
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Eye-catchy Designs
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            We craft visuals that speak to your ideal customers. Ready for an
            extraordinary brand transformation?
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Social Media
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Ads
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Videos
            </button>
          </div>
        </div>
      </div>

      {/* === CARD 3: Social Media === */}
      <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full h-[45vh]">
        {/* Left Chart Image */}
        <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-2xl p-4 shadow-inner">
            <div className="relative w-72 h-72">
              <Image
                src="/chart.png"
                alt="Chart"
                fill
                className="object-contain rounded-xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="mt-6 md:mt-0 md:ml-10 flex flex-col justify-center">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            SOCIAL • SOCIAL • SOCIAL
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Social Media
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            Ready to make your brand the talk of the social town? Dive into our
            Social Media Management expertise and let your brand resonate across
            digital platforms!
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Facebook Ads
            </button>
            <button className="px-4 py-2 bg-gray-200 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Google Ads
            </button>
          </div>
        </div>
      </div>

      {/* === CARD 4: Automation === */}
      <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full h-[45vh]">
        {/* Left Content */}
        <div className="mt-6 md:mt-0 md:ml-10 flex flex-col justify-center">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            AUTOMATE • AUTOMATE • AUTOMATE
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Automation
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            Automate the manual task, Save the time and energy, Only focus on
            delivering quality
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              CRM
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Lead Gen
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Business Flows
            </button>
          </div>
        </div>

        {/* Right Chart Image */}
        <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-2xl p-4 shadow-inner">
            <div className="relative w-72 h-72">
              <Image
                src="/chart.png"
                alt="Chart"
                fill
                className="object-contain rounded-xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* === CARD 5: Web Development === */}
      <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full h-[45vh]">
        {/* Left Chart Image */}
        <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-2xl p-4 shadow-inner">
            <div className="relative w-72 h-72">
              <Image
                src="/chart.png"
                alt="Chart"
                fill
                className="object-contain rounded-xl"
                priority
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="mt-6 md:mt-0 md:ml-10 flex flex-col justify-center">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            WEB • WEB • WEB
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Web Development
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            From tech wizardry to seamless online experiences – enter the world
            of Technical Solutions. We transform digital hiccups into high-fives
            for your users.
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Website Development
            </button>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Landing Pages
            </button>
          </div>
        </div>
      </div>

      {/* === CARD 6: Robust SEO === */}
      <div className="flex flex-col md:flex-row bg-white shadow-xl rounded-3xl p-6 md:p-10 max-w-5xl w-full h-[45vh]">
        {/* Left Content */}
        <div className="mt-6 md:mt-0 md:ml-10 flex flex-col justify-center">
          <span className="text-xs font-medium bg-purple-100 text-purple-700 px-3 py-1 rounded-full w-fit mb-2">
            SEO • SEO • SEO
          </span>
          <h2 className="text-3xl font-bold text-purple-600 mb-3">
            Robust SEO
          </h2>
          <p className="text-gray-600 text-base max-w-md mb-5">
            Elevate your online presence, automate workflows, and define digital
            brilliance with hassle-free SEO
          </p>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Social Media
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Ads
            </button>
            <button className="px-4 py-2 bg-gray-300 hover:bg-gray-200 text-gray-800 rounded-md text-sm">
              Videos
            </button>
          </div>
        </div>

        {/* Right Chart Image */}
        <div className="flex-shrink-0 flex justify-center items-center w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-2xl p-4 shadow-inner">
            <div className="relative w-72 h-72">
              <Image
                src="/chart.png"
                alt="Chart"
                fill
                className="object-contain rounded-xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
