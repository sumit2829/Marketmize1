"use client";

import Link from "next/link";

const Header = () => {
  return (
    <header className="w-full flex justify-center py-4 bg-white shadow-sm">
      <div className="flex items-center justify-between w-[90%]  bg-white px-6 py-2 rounded-2xl shadow-lg">
        {/* Logo */}

        <Link href="/" className="font-bold text-lg text-gray-800">
          Marketmize
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
          <Link href="/Services1.0" className="hover:text-purple-600">
            Services
          </Link>
          <Link href="/clients" className="hover:text-purple-600">
            Clients
          </Link>
          <Link href="/why-Marketmize" className="hover:text-purple-600">
            Why Marketmize?
          </Link>
          <Link href="/Review" className="hover:text-purple-600">
            Reviews
          </Link>
          <Link href="/faqs" className="hover:text-purple-600">
            FAQs
          </Link>
        </nav>

        {/* CTA Button */}
        <Link
          href="#chat"
          className="bg-gray-900 text-white text-sm px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          Chat Now
        </Link>
      </div>
    </header>
  );
};

export default Header;
