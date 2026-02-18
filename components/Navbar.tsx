// components/Navbar.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      {/* Dark Green Top Bar */}
      <div className="bg-green-800" style={{ height: '0.45rem' }}></div>
      
      <div className="bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between h-14 md:h-20">
            {/* Logo and Brand Text */}
            <div className="flex items-center space-x-3 md:space-x-4">
              <a href="#" className="flex items-center">
                <Image
                  src="/assests/logo.jpg"
                  alt="Bhasa Eco Village Logo"
                  width={120}
                  height={120}
                  className="h-12 w-12 md:h-16 md:w-16 object-contain"
                  priority
                />
              </a>
              <div className="hidden sm:block">
                <div className="text-lg md:text-xl font-bold text-gray-900">
                  BHASA
                </div>
                <div className="text-sm md:text-base font-medium text-teal-600">
                  Eco Village
                </div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              <a href="#home" className="text-gray-700 hover:text-primary-600 transition-colors">
                Home
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-primary-600 transition-colors">
                Pricing
              </a>
              <a href="#facilities" className="text-gray-700 hover:text-primary-600 transition-colors">
                Facilities
              </a>
              <a href="#gallery" className="text-gray-700 hover:text-primary-600 transition-colors">
                Gallery
              </a>
              <a href="#emi" className="text-gray-700 hover:text-primary-600 transition-colors">
                EMI Options
              </a>
              <a href="#book-now" className="text-gray-700 hover:text-primary-600 transition-colors">
                Book Now
              </a>
              <a href="#contact" className="btn-primary">
                Contact Us
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary-600 focus:outline-none"
                aria-label="Toggle menu"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden pb-3">
              <div className="flex flex-col space-y-3">
                <a
                  href="#home"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  Home
                </a>
                <a
                  href="#pricing"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  Pricing
                </a>
                <a
                  href="#facilities"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  Facilities
                </a>
                <a
                  href="#gallery"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  Gallery
                </a>
                <a
                  href="#emi"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  EMI Options
                </a>
                <a
                  href="#book-now"
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-700 hover:text-primary-600 transition-colors py-1"
                >
                  Book Now
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="text-sm btn-primary text-center py-2"
                >
                  Contact Us
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

