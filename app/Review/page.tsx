"use client";
import Image from "next/image";
import React from "react";

const page = () => {
  const logosRow1 = [
    "/review/google1.webp",
    "/logo2.png",
    "/logo3.png",
    "/logo4.png",
    "/logo5.png",
  ];

  const logosRow2 = [
    "/logo6.png",
    "/logo7.png",
    "/logo8.png",
    "/logo9.png",
    "/logo10.png",
  ];

  return (
    <>
      {/* Testimonial Section */}
      <section className="py-16 px-6 bg-gradient-to-b from-white via-purple-50 to-white">
        <div className="text-center mb-10">
          <span className="inline-block bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            REVIEWS • REVIEWS • REVIEWS
          </span>
          <h2 className="text-4xl font-bold text-purple-600 flex justify-center items-center gap-2">
            <span>👍</span> Hear from them
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Testimonial 1 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md relative">
            <div className="relative w-full h-64">
              <Image
                src="/naman.png"
                alt="Naman Deshmukh"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                SOLD COURSE TO 15,000+ PEOPLE
              </p>
              <h3 className="font-bold text-lg text-gray-800 mb-2">
                Naman Deshmukh effortlessly launched his course to stardom with
                Adymize's magic touch
              </h3>
              <button className="mt-2 inline-block text-sm text-white bg-orange-400 hover:bg-orange-500 px-4 py-2 rounded">
                Click here to Watch 🎥
              </button>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-md relative">
            <div className="relative w-full h-64">
              <Image
                src="/rahul.png"
                alt="Rahul Raz"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                4CR+ REVENUE GENERATED
              </p>
              <h3 className="font-bold text-lg text-gray-800 mb-2">
                Rahul Raz worked his astrological wonders with Adymize's magic
                touch
              </h3>
              <button className="mt-2 inline-block text-sm text-white bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
                Click here to Watch 🎥
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Marquee Section */}
      <section className="py-10 bg-gray-50 overflow-hidden">
        {/* Row 1 */}
        <div className="whitespace-nowrap overflow-hidden mb-6">
          <div className="inline-flex animate-marquee">
            {[...logosRow1, ...logosRow1].map((logo, index) => (
              <div key={index} className="mx-4 w-32 h-20 relative">
                <Image
                  src={logo}
                  alt={`Logo ${index + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 (Reverse) */}
        <div className="whitespace-nowrap overflow-hidden">
          <div className="inline-flex animate-marquee reverse">
            {[...logosRow2, ...logosRow2].map((logo, index) => (
              <div key={index} className="mx-4 w-32 h-20 relative">
                <Image
                  src={logo}
                  alt={`Logo ${index + 6}`}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
