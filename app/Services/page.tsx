"use client";
import React from "react";
import {
  ChartBar,
  Users,
  FileText,
  Megaphone,
  Smartphone,
  Settings,
} from "lucide-react";

// Services Data
const services = [
  {
    icon: <ChartBar className="w-6 h-6 text-purple-600" />,
    title: "Strategic Marketing",
    description:
      "Catapult your brand into the spotlight with our genius strategies – it's like magic, but for marketing.",
  },
  {
    icon: <Users className="w-6 h-6 text-purple-600" />,
    title: "Social Media Management",
    description:
      "Hands-free social success! While you focus on your cat videos, we’ll make sure your brand shines across all social platforms.",
  },
  {
    icon: <FileText className="w-6 h-6 text-purple-600" />,
    title: "Search Engine Optimization (SEO)",
    description:
      "Boost your online swagger! We'll spruce up your website so Google has no choice but to be your biggest fan.",
  },
  {
    icon: <Megaphone className="w-6 h-6 text-purple-600" />,
    title: "Creative Design",
    description:
      "Picture-perfect branding and graphics – we make your competitors jealous, and your audience adore you.",
  },
  {
    icon: <Smartphone className="w-6 h-6 text-purple-600" />,
    title: "Technical Solutions",
    description:
      "From tech wizardry to seamless online experiences, we turn digital hiccups into high-fives for your users.",
  },
  {
    icon: <Settings className="w-6 h-6 text-purple-600" />,
    title: "Automation Services",
    description:
      "Automagically enhance efficiency! Our automation tricks make your processes smoother than a freshly buttered slide.",
  },
];

// Main Component
const page = () => {
  return (
    <section className="bg-gradient-to-br from-white via-violet-50 to-white py-20">
      <div className="max-w-6xl mx-auto text-center px-6">
        <p className="text-sm text-purple-500 font-semibold">NEW!</p>
        <h2 className="text-4xl font-bold text-purple-700 mb-12">
          Our Services
        </h2>

        <div className="grid md:grid-cols-2 gap-10 bg-white rounded-3xl p-10 shadow-md relative overflow-hidden">
          {/* Radial gradient overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-purple-200/20 via-purple-300/30 to-transparent rounded-3xl pointer-events-none z-0" />

          {/* Service cards */}
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 relative z-10"
            >
              <div className="shrink-0">{service.icon}</div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call-to-action */}
        <div className="mt-10">
          <a
            href="#"
            className="inline-block border border-black px-6 py-3 rounded-full text-sm font-medium hover:bg-black hover:text-white transition"
          >
            Let’s Schedule a Call
          </a>
        </div>
      </div>
    </section>
  );
};

export default page;
