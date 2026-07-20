/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Page } from "../types";
import { Sparkles, Calendar, Menu, X, Instagram, Heart } from "lucide-react";

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onBookNowClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: Page.Home, label: "Home" },
    { id: Page.About, label: "About" },
    { id: Page.Services, label: "Services" },
    { id: Page.Gallery, label: "Gallery" },
    { id: Page.Testimonials, label: "Reviews" },
    { id: Page.Blog, label: "Wellness Blog" }
  ];

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-sky-light shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div 
            id="nav-logo" 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => { setCurrentPage(Page.Home); setIsOpen(false); }}
          >
            {/* Elegant SVG Lotus Logo */}
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-brand-sky-light border border-brand-sky/40 shadow-inner group-hover:bg-brand-sky/20 transition-all duration-500">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="w-6 h-6 text-brand-charcoal group-hover:scale-110 transition-transform duration-500"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                {/* Elegant Lotus petals */}
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M12 3c-1.2 2.5-4 4.5-7 4.5 3 0 5.8 2 7 4.5 1.2-2.5 4-4.5 7-4.5-3 0-5.8-2-7-4.5z" 
                  className="fill-brand-sky-light/50"
                />
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M12 12c-1.5 2-4.5 3-7.5 3 3 0 6 2 7.5 4.5 1.5-2.5 4.5-4.5 7.5-4.5-3 0-6-1-7.5-3z" 
                />
                <circle cx="12" cy="12" r="1.5" className="fill-brand-warm" />
              </svg>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-warm opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-warm"></span>
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl tracking-wider font-semibold text-brand-charcoal leading-none">
                LUMINA
              </span>
              <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-brand-warm-dark font-medium leading-none mt-1">
                Wellness Spa
              </span>
            </div>
          </div>

          {/* Center Social Tag & Username */}
          <div id="nav-social-badge" className="hidden lg:flex items-center space-x-1 px-3 py-1 bg-brand-sky-light border border-brand-sky/20 rounded-full hover:bg-brand-sky-medium/50 transition-colors duration-300">
            <Instagram className="w-3.5 h-3.5 text-brand-charcoal/80" />
            <span className="font-mono text-xs text-brand-charcoal/80 font-medium tracking-wide">
              @luminaspa
            </span>
          </div>

          {/* Desktop Navigation links */}
          <nav id="desktop-nav" className="hidden md:flex space-x-1 lg:space-x-4 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => setCurrentPage(item.id)}
                className={`px-3 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-md cursor-pointer ${
                  currentPage === item.id
                    ? "text-brand-charcoal bg-brand-sky-light/80 font-semibold border-b-2 border-brand-sky"
                    : "text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-cream-light"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Book Now Button */}
            <button
              id="sticky-book-now-button"
              onClick={onBookNowClick}
              className="ml-4 px-5 py-2.5 text-sm font-medium tracking-wider text-brand-charcoal bg-brand-sky hover:bg-brand-sky/80 active:scale-95 hover:shadow-md transition-all duration-300 rounded-full border border-brand-sky/20 flex items-center space-x-2 shadow-sm cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-brand-charcoal" />
              <span>Book Session</span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <div id="mobile-menu-toggle" className="md:hidden flex items-center space-x-3">
            <button
              onClick={onBookNowClick}
              className="px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-charcoal bg-brand-sky rounded-full flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-brand-charcoal hover:bg-brand-sky-light/80 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu panel */}
      {isOpen && (
        <div id="mobile-nav-menu" className="md:hidden bg-white border-b border-brand-sky-light animate-in fade-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-md text-base font-medium ${
                  currentPage === item.id
                    ? "bg-brand-sky-light text-brand-charcoal font-semibold border-l-4 border-brand-sky"
                    : "text-brand-charcoal/75 hover:bg-brand-cream-light hover:text-brand-charcoal"
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-4 border-t border-brand-sky-light">
              <button
                onClick={() => {
                  onBookNowClick();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-brand-sky text-brand-charcoal font-medium rounded-full shadow-sm"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Now</span>
              </button>
              
              <div className="mt-4 flex items-center justify-center space-x-2 text-brand-charcoal/60 font-mono text-xs">
                <Instagram className="w-4 h-4" />
                <span>Follow us: @luminaspa</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
