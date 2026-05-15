// This line is important! It tells Next.js that this is a "Client Component"
// This is required for components that use interactivity, like our mobile menu state.
'use client';

import { useState } from 'react'; // Import useState for managing mobile menu
import Link from 'next/link'; // Import Link for client-side navigation
import Image from 'next/image'; // Import Image for the logo
import { FaBars, FaTimes } from 'react-icons/fa'; // Import icons

const Header = () => {
  // 'isOpen' will be true or false, and 'setIsOpen' is the function to change it.
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white py-2">
      <nav className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo with Image and Text */}
        <Link href="/" className="flex items-center space-x-2">
          {/* Assumes your logo is in public/logo.svg */}
          <Image src="/logo.jpg" alt="JalYukt Logo" width={32} height={32} />
          <span className="text-2xl font-bold text-blue-900">JalYukt</span>
        </Link>

        {/* Desktop Navigation & Button Wrapper */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex items-center space-x-8">
            <li>
              <Link
                href="#"
                className="font-medium text-gray-700 hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="font-medium text-gray-700 hover:text-blue-600">
                About
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="font-medium text-gray-700 hover:text-blue-600">
                Features
              </Link>
            </li>
            <li>
              <Link
                href="/transparency"
                className="font-medium text-gray-700 hover:text-blue-600">
                Transparency
              </Link>
            </li>
          </ul>
          {/* Desktop Download Button */}
          <Link
            href="#"
            className="bg-blue-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-transform duration-300 hover:-translate-y-1">
            Download App
          </Link>
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-blue-900 text-2xl">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {/* This section only shows if 'isOpen' is true */}
      {isOpen && (
        <div className="md:hidden mt-4 px-6">
          <ul className="flex flex-col items-center space-y-4">
            <li>
              <Link
                href="#"
                className="font-medium text-blue-900 hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="font-medium text-blue-900 hover:text-blue-600">
                About
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="font-medium text-blue-900 hover:text-blue-600">
                Features
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="font-medium text-blue-900 hover:text-blue-600">
                Transparency
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="w-full text-center bg-blue-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-600 transition-transform duration-300 hover:-translate-y-1">
                Download App
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
