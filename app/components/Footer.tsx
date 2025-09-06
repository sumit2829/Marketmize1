"use client";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-wrap justify-between text-sm text-gray-600 gap-10">
        {/* Column 1: Company */}
        <div className="w-full sm:w-[45%] md:w-[22%]">
          <h3 className="text-gray-800 font-semibold mb-4">Company</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about">About Us</Link>
            </li>
            <li>
              <Link href="/careers">Careers</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Services */}
        <div className="w-full sm:w-[45%] md:w-[22%]">
          <h3 className="text-gray-800 font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/services/seo">SEO</Link>
            </li>
            <li>
              <Link href="/services/ads">Paid Ads</Link>
            </li>
            <li>
              <Link href="/services/content">Content Marketing</Link>
            </li>
            <li>
              <Link href="/services/branding">Branding</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div className="w-full sm:w-[45%] md:w-[22%]">
          <h3 className="text-gray-800 font-semibold mb-4">Resources</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/faqs">FAQs</Link>
            </li>
            <li>
              <Link href="/case-studies">Case Studies</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Use</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-gray-700 border-t border-gray-200">
        © {new Date().getFullYear()} Marketmize. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
