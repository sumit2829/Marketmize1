import React from "react";

const Hero = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-br from-pink-100 via-white to-blue-100">
      <h1 className="text-4xl md:text-6xl font-extrabold text-blue-800 leading-tight">
        Accelerate Your Ad Performance <br />
        <span className="text-purple-600 relative inline-block">
          Maximize Your Revenue.
          <span className="absolute left-0 bottom-0 w-full h-1 bg-purple-400 rounded-full mt-1"></span>
        </span>
      </h1>

      <p className="mt-6 text-gray-700 max-w-xl mx-auto text-lg">
        5+ years | 511+ Brands | 60+ Crore Ad spent <br />A dedicated team of
        specialists, delivering remarkable work to our clients worldwide!
      </p>

      <button className="mt-8 bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
        Book a Strategy Call
      </button>

      <p className="mt-10 text-sm font-medium text-gray-600">
        Our Performance Marketing Services are Certified by
      </p>

      <div className="flex items-center justify-center gap-8 mt-4 flex-wrap">
        <img
          src="/Hero-image/Meta-Logo.png"
          alt="Meta Partner"
          className="h-20"
        />
        <img
          src="/Hero-image/shopify.webp"
          alt="Shopify Partner"
          className="h-50"
        />
        <img
          src="/Hero-image/Google-Logo.webp"
          alt="Google Partner"
          className="h-20"
        />
      </div>
    </div>
  );
};

export default Hero;
