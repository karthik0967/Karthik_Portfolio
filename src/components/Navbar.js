"use client" // 1. Tells Next.js this component needs interactivity (onClick)

import Link from 'next/link'; // 2. The Next.js way to link pages
import { useState } from 'react'; // 3. To manage the menu open/close state

export default function Navbar() {
  // This variable 'isOpen' tracks if the mobile menu is visible.
  // 'setIsOpen' is the switch we click to change it.
  const [isOpen, setIsOpen] = useState(false);

  return (
    // 'fixed': Sticks to top. 'z-50': Stays above everything else.
    <nav className="fixed top-0 w-full z-50  shadow-md">
      
      {/* Container to center content and add margins */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Flexbox container for the row */}
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Karthik Ravi
            </Link>
          </div>

          {/* Desktop Menu - Hidden on mobile, Flex on Medium (md) screens */}
          <div className="hidden md:flex space-x-8">
            <Link href="#about" className="text-gray-700 hover:text-blue-600 transition">About</Link>
            <Link href="#skills" className="text-gray-700 hover:text-blue-600 transition">Skills</Link>
            <Link href="#experience" className="text-gray-700 hover:text-blue-600 transition">Experience</Link>
            <Link href="#education" className="text-gray-700 hover:text-blue-600 transition">Education</Link>
            <Link href="#projects" className="text-gray-700 hover:text-blue-600 transition">Projects</Link>
            <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
          </div>

          {/* Mobile Menu Button - Hidden on desktop (md), Visible on mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-700 focus:outline-none"
            >
              {/* If open, show X icon. If closed, show Hamburger icon */}
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown - Only shows if isOpen is true */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#about" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">About</Link>
            <Link href="#skills" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Skills</Link>
            <Link href="#experience" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Experience</Link> 
            <Link href="#education" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Education</Link> 
            <Link href="#projects" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Projects</Link>
            <Link href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}