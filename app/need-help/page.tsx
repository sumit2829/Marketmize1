"use client";
import React, { useState } from "react";
import { PlusIcon, MinusIcon } from "@heroicons/react/24/outline";

const faqs = [
  {
    question: "Why should I choose Adymize over other agencies?",
    answer:
      "Adymize offers tailored digital strategies, transparent communication, and a proven track record in delivering ROI-driven results.",
  },
  {
    question: "What sets Adymize apart from the competition?",
    answer:
      "We focus on data-driven decisions, expert-level execution, and personalized service for every client, regardless of size.",
  },
  {
    question: "How can Adymize guarantee accurate reporting?",
    answer:
      "We integrate advanced analytics tools and offer real-time reporting dashboards to ensure complete transparency and precision.",
  },
];

const Page = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="h-[80vh] bg-gradient-to-b from-white to-[#f4f7fe] flex items-center justify-center">
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-xl p-10 mb-20">
        <h2 className="text-center text-4xl sm:text-6xl font-bold text-purple-600 mb-6 flex items-center justify-center gap-4">
          Need Help? <span>👨🏻‍💻</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between w-full text-left text-lg font-medium text-gray-900 border-b py-4"
              >
                {faq.question}
                {openIndex === index ? (
                  <MinusIcon className="h-6 w-6 text-gray-500" />
                ) : (
                  <PlusIcon className="h-6 w-6 text-gray-500" />
                )}
              </button>
              {openIndex === index && (
                <div className="text-sm text-gray-600 mt-2 px-1">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
