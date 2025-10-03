import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-2xl font-bold mb-2">NutriAI</h3>
          <p className="text-gray-300">Your AI-powered health companion</p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-green-300 transition-colors"><FaFacebookF /></a>
            <a href="#" className="hover:text-green-300 transition-colors"><FaTwitter /></a>
            <a href="#" className="hover:text-green-300 transition-colors"><FaInstagram /></a>
          </div>
        </div>

        
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <Link to="/" className="hover:text-green-300 transition-colors mb-2">Home</Link>
          <Link to="/about" className="hover:text-green-300 transition-colors mb-2">About</Link>
          <Link to="/contact" className="hover:text-green-300 transition-colors mb-2">Contact</Link>
        </div>

        
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-lg font-semibold mb-4">Support</h4>
          <p className="text-gray-300 mb-2">Help Center</p>
          <p className="text-gray-300 mb-2">Privacy Policy</p>
          <p className="text-gray-300">Terms of Service</p>
        </div>
      </div>

      
      <div className="border-t border-green-800 mt-8 py-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} NutriAI. All rights reserved.
      </div>
    </footer>
  );
}
