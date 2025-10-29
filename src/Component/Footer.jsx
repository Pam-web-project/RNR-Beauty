import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-pink-100 text-gray-700 py-10 px-5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-pink-600">RNR Beauty</h1>
          <p className="mt-2 text-sm">
            Discover premium skincare and makeup products curated for every skin
            type.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="/" className="hover:text-pink-500">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-pink-500">
                Products
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-pink-500">
                About Us
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-pink-500">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Support</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <a href="/faq" className="hover:text-pink-500">
                FAQ
              </a>
            </li>
            <li>
              <a href="/shipping" className="hover:text-pink-500">
                Shipping & Returns
              </a>
            </li>
            <li>
              <a href="/policy" className="hover:text-pink-500">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-pink-500">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Follow Us</h2>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="text-pink-500 hover:text-pink-700">
              <FaFacebook />
            </a>
            <a href="#" className="text-pink-500 hover:text-pink-700">
              <FaInstagram />
            </a>
            <a href="#" className="text-pink-500 hover:text-pink-700">
              <FaTwitter />
            </a>
            <a href="#" className="text-pink-500 hover:text-pink-700">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} GlowBeauty. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
