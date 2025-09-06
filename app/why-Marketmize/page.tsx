"use client";
import React from "react";
import { CheckCircle, MinusCircle } from "lucide-react";

const page = () => {
  return (
    <div className="max-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 flex items-center justify-center p-6  ">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-6xl p-8 md:p-14 text-center ">
        {/* Heading */}
        <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full mb-3 inline-block">
          SPECIAL • SPECIAL • SPECIAL
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
          What makes us unique?
        </h1>
        <p className="text-gray-700 mb-6 font-medium">Marketmize V/S Others</p>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-gray-200 pt-8 text-left">
          {/* Others */}
          <div>
            <button className="md:px-50 py-1 text-1xl font-semibold bg-gray-100 text-gray-700 rounded-full mb-5">
              OTHERS
            </button>
            <ul className="grid items-center justify-center grid-col space-y-4 text-gray-500 ">
              <li className="flex gap-2">
                <MinusCircle className="w-5 h-5 text-gray-400 mt-1" />
                <span>Longer turnaround time</span>
              </li>
              <li className="flex gap-2">
                <MinusCircle className="w-5 h-5 text-gray-400 mt-1" />
                <span>Mediocre methods</span>
              </li>
              <li className="flex gap-2">
                <MinusCircle className="w-5 h-5 text-gray-400 mt-1" />
                <span>Lack of timely reporting</span>
              </li>
              <li className="flex gap-2">
                <MinusCircle className="w-5 h-5 text-gray-400 mt-1" />
                <span>No prompt answers</span>
              </li>
            </ul>
          </div>

          {/* Marketmize */}
          <div>
            <button className="px-45 py-1 text-1xl font-semibold text-purple-800 rounded-full mb-5">
              Marketmize
            </button>
            <ul className=" grid  items-center justify-center  grid-col space-y-4 text-gray-700">
              <li className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-purple-500 mt-1" />
                <span>Faster and quick responses</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-purple-500 mt-1" />
                <span>Ethical Approach</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-purple-500 mt-1" />
                <span>Accurate Reporting</span>
              </li>
              <li className="flex gap-2">
                <CheckCircle className="w-5 h-5 text-purple-500 mt-1" />
                <span>Precise Resolutions</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-10  ">
          <p className="text-sm text-gray-600">
            Still have a question?{" "}
            <a
              href="#"
              className="text-purple-700 underline hover:text-purple-800"
            >
              Chat with our experts
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
