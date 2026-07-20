/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GALLERY_DATA } from "../data";
import { Page } from "../types";
import { Camera, Eye, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface GalleryViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function GalleryView({ setCurrentPage, onBookNowClick }: GalleryViewProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = [
    { id: "all", label: "Full View" },
    { id: "rooms", label: "Treatment Rooms" },
    { id: "lobby", label: "Lounge & Lobby" },
    { id: "treatments", label: "Therapies" },
    { id: "details", label: "Botanical Details" }
  ];

  // Filter gallery images
  const filteredGallery = GALLERY_DATA.filter((img) => activeTab === "all" || img.category === activeTab);

  // Lightbox navigation helpers
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredGallery.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredGallery.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <div id="gallery-view" className="animate-fade-in bg-brand-cream-light min-h-screen pb-20">
      
      {/* Page Header */}
      <section id="gallery-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
        <div className="absolute inset-0 bg-brand-sky-light/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
            The Ambiance
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            Our Sensory Space
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Step inside our calming, minimalist interiors. Designed with soft textures, clean woods, and custom-balanced light panels to ease cognitive strain.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section id="gallery-tabs" className="py-8 bg-white border-b border-brand-sky-light sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setLightboxIndex(null); }}
                className={`px-4.5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-brand-sky text-brand-charcoal font-bold shadow-sm"
                    : "bg-brand-cream-light text-brand-charcoal/75 hover:bg-brand-sky-light hover:text-brand-charcoal"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section id="gallery-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((img, idx) => (
            <div 
              key={img.id}
              onClick={() => setLightboxIndex(idx)}
              className="group bg-white rounded-2xl border border-brand-sky-light overflow-hidden shadow-sm hover:shadow-md cursor-pointer relative"
            >
              
              {/* Image box */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={img.imageUrl} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-charcoal/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-5 h-5 text-brand-charcoal" />
                  </div>
                </div>

                {/* Category small pill */}
                <div className="absolute top-4 left-4 px-3.5 py-1 bg-white/95 backdrop-blur-sm border border-brand-sky/20 text-[10px] font-mono tracking-widest uppercase text-brand-charcoal rounded-full">
                  {img.category}
                </div>
              </div>

              {/* Title box */}
              <div className="p-5 text-center">
                <h3 className="font-serif text-base font-semibold text-brand-charcoal group-hover:text-brand-warm-dark transition-colors">
                  {img.title}
                </h3>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Live Tour Callout */}
      <section id="tour-callout" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-white border border-brand-sky-light rounded-2xl p-8 sm:p-12 text-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sky/15 rounded-full filter blur-xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-warm/15 rounded-full filter blur-xl pointer-events-none"></div>
          
          <div className="w-12 h-12 bg-brand-sky-light rounded-full flex items-center justify-center mx-auto mb-6">
            <Camera className="w-6 h-6 text-brand-charcoal" />
          </div>

          <h3 className="font-serif text-2xl font-bold text-brand-charcoal">
            Want to tour the spaces before you book?
          </h3>
          
          <p className="text-sm text-brand-charcoal/70 max-w-lg mx-auto mt-3 leading-relaxed">
            We love showing off our high-end filtration facilities, pure eucalyptus steam systems, and couples suites. Send us a message or give us a call to coordinate a private 15-minute walkthrough.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={onBookNowClick}
              className="w-full sm:w-auto px-6 py-3.5 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal font-semibold text-xs tracking-wider uppercase rounded-full shadow-sm cursor-pointer text-center"
            >
              Book My Treatment
            </button>
            <a
              href="tel:+18005555893"
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-brand-sky/35 text-brand-charcoal font-semibold text-xs tracking-wider uppercase rounded-full cursor-pointer text-center"
            >
              Call Concierge Desk
            </a>
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center px-4 animate-in fade-in duration-300"
        >
          {/* Close button */}
          <button 
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Controls */}
          <button 
            onClick={handlePrev}
            className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={handleNext}
            className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Lightbox content */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center space-y-4"
          >
            <img 
              src={filteredGallery[lightboxIndex].imageUrl} 
              alt={filteredGallery[lightboxIndex].title} 
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/15"
              referrerPolicy="no-referrer"
            />
            
            <div className="text-center">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-sky font-medium">
                {filteredGallery[lightboxIndex].category}
              </span>
              <h4 className="font-serif text-lg sm:text-xl text-white mt-1">
                {filteredGallery[lightboxIndex].title}
              </h4>
              <p className="text-white/40 text-xs font-mono mt-2">
                Image {lightboxIndex + 1} of {filteredGallery.length}
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
