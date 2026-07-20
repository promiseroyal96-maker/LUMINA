/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Page } from "./types";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import GalleryView from "./components/GalleryView";
import TestimonialsView from "./components/TestimonialsView";
import BookingView from "./components/BookingView";
import BlogView from "./components/BlogView";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);

  // Scroll to top of viewport on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Unified Book Now CTA handler
  const handleBookNow = (serviceId?: string) => {
    if (serviceId) {
      setPreselectedServiceId(serviceId);
    } else {
      setPreselectedServiceId(null);
    }
    setCurrentPage(Page.Booking);
  };

  // Render current view
  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return (
          <HomeView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={() => handleBookNow()} 
          />
        );
      case Page.About:
        return (
          <AboutView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={() => handleBookNow()} 
          />
        );
      case Page.Services:
        return (
          <ServicesView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={(id) => handleBookNow(id)} 
          />
        );
      case Page.Gallery:
        return (
          <GalleryView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={() => handleBookNow()} 
          />
        );
      case Page.Testimonials:
        return (
          <TestimonialsView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={() => handleBookNow()} 
          />
        );
      case Page.Blog:
        return (
          <BlogView 
            setCurrentPage={setCurrentPage} 
            onBookNowClick={() => handleBookNow()} 
          />
        );
      case Page.Booking:
        return (
          <BookingView 
            preselectedServiceId={preselectedServiceId}
            setPreselectedServiceId={setPreselectedServiceId}
            setCurrentPage={setCurrentPage} 
          />
        );
      default:
        return <HomeView setCurrentPage={setCurrentPage} onBookNowClick={() => handleBookNow()} />;
    }
  };

  return (
    <div id="lumina-app" className="bg-brand-cream-light text-brand-charcoal font-sans min-h-screen flex flex-col selection:bg-brand-sky selection:text-brand-charcoal">
      
      {/* 1. Sticky Header Navigation */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onBookNowClick={() => handleBookNow()} 
      />

      {/* 2. Main content container with motion layout fade animations */}
      <main id="main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Full Footer */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        onBookNowClick={() => handleBookNow()} 
      />

    </div>
  );
}
