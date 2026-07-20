/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SERVICES_DATA, PACKAGES_DATA } from "../data";
import { Page, Service, SpaPackage } from "../types";
import { Search, Filter, Clock, DollarSign, Calendar, Sparkles, CheckCircle, Flame, Gift } from "lucide-react";

interface ServicesViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: (preselectedServiceId?: string) => void;
}

export default function ServicesView({ setCurrentPage, onBookNowClick }: ServicesViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Treatments" },
    { id: "massage", label: "Deep Massages" },
    { id: "facial", label: "Botanical Facials" },
    { id: "body", label: "Body Wraps & Scrubs" },
    { id: "packages", label: "Luxury Packages" }
  ];

  // Filter service items
  const filteredServices = SERVICES_DATA.filter((service) => {
    const matchesSearch = 
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.benefits.some(b => b.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = activeCategory === "all" || service.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div id="services-view" className="animate-fade-in bg-brand-cream-light min-h-screen pb-20">
      
      {/* 1. Header */}
      <section id="services-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
        <div className="absolute inset-0 bg-brand-sky-light/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
            The Treatment Menu
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            Curated Serene Therapies
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Every session is custom-tailored to your skin type, nervous state, and bodily feedback. Click "Reserve" to locking in a personalized wellness experience.
          </p>
        </div>
      </section>

      {/* 2. Controls & Search */}
      <section id="services-controls" className="py-8 bg-white border-b border-brand-sky-light sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-brand-sky text-brand-charcoal font-bold shadow-sm"
                      : "bg-brand-cream-light text-brand-charcoal/70 hover:bg-brand-sky-light hover:text-brand-charcoal"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
              <input
                type="text"
                placeholder="Search massage, peptide, rose, exfoliate..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-brand-cream-light border border-brand-sky/25 rounded-xl text-sm focus:outline-none focus:border-brand-sky focus:bg-white text-brand-charcoal shadow-inner"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 3. Main Treatments Grid */}
      <section id="treatments-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {activeCategory !== "packages" && (
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <Sparkles className="w-5 h-5 text-brand-warm-dark" />
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Primary Treatments</h2>
            </div>

            {filteredServices.length === 0 ? (
              <div className="text-center py-16 bg-white border border-brand-sky-light rounded-2xl p-8 shadow-sm">
                <p className="text-brand-charcoal/60 text-base">No services found matching your search criteria.</p>
                <button 
                  onClick={() => { setSearchTerm(""); setActiveCategory("all"); }}
                  className="mt-4 px-4 py-2 bg-brand-sky text-brand-charcoal text-xs font-bold rounded-lg cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredServices.map((service) => (
                  <div 
                    key={service.id}
                    className="bg-white rounded-2xl border border-brand-sky-light overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
                  >
                    
                    {/* Realistic Image with referrerPolicy */}
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={service.imageUrl} 
                        alt={service.name} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-white/95 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider text-brand-charcoal rounded-full border border-brand-sky/20 shadow-sm">
                        {service.duration} mins
                      </div>
                      <div className="absolute bottom-4 left-4 px-3.5 py-1 bg-brand-sky text-brand-charcoal text-[11px] uppercase font-mono tracking-widest font-semibold rounded-full border border-white/40 shadow-sm">
                        {service.category}
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-lg font-bold text-brand-charcoal group-hover:text-brand-warm-dark transition-colors">
                          {service.name}
                        </h3>
                        <span className="font-serif text-lg font-bold text-brand-charcoal pl-2">
                          ${service.price}
                        </span>
                      </div>

                      <p className="text-sm text-brand-charcoal/75 mt-3 leading-relaxed flex-grow">
                        {service.description}
                      </p>

                      {/* Benefits Section */}
                      <div className="mt-5 pt-4 border-t border-brand-sky-light">
                        <p className="text-[10px] uppercase font-mono tracking-widest text-brand-charcoal/50 font-bold mb-2.5">Key Outcomes</p>
                        <ul className="space-y-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-xs text-brand-charcoal/80">
                              <CheckCircle className="w-4 h-4 text-brand-warm-dark shrink-0 mt-0.5" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Reserve Button - pre-selects the treatment in booking form */}
                      <button
                        onClick={() => onBookNowClick(service.id)}
                        className="mt-6 w-full py-3 bg-brand-sky-light hover:bg-brand-sky text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm border border-brand-sky/10"
                      >
                        <Calendar className="w-4 h-4 text-brand-charcoal" />
                        <span>Reserve Session</span>
                      </button>

                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. Luxury Packages Section */}
        {(activeCategory === "all" || activeCategory === "packages") && (
          <div className="mt-20">
            <div className="flex items-center space-x-2 mb-8">
              <Gift className="w-5 h-5 text-brand-warm-dark" />
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Exclusive Spa Packages</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {PACKAGES_DATA.map((pkg) => (
                <div 
                  key={pkg.id}
                  className={`bg-white rounded-2xl border p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-shadow duration-300 ${
                    pkg.popular ? "border-brand-sky bg-brand-sky-light/10 ring-1 ring-brand-sky/30" : "border-brand-sky-light"
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-warm text-brand-charcoal text-[10px] uppercase font-mono tracking-widest font-bold px-4 py-1 rounded-full shadow-sm">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-charcoal">{pkg.name}</h3>
                    
                    <div className="flex items-baseline space-x-2 mt-4">
                      <span className="font-serif text-3xl font-bold text-brand-charcoal">${pkg.price}</span>
                      {pkg.originalPrice && (
                        <span className="font-mono text-sm text-brand-charcoal/40 line-through">${pkg.originalPrice}</span>
                      )}
                      <span className="text-xs text-brand-charcoal/50 font-mono ml-1">/ {pkg.duration} mins</span>
                    </div>

                    <p className="text-sm text-brand-charcoal/75 mt-4 leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="mt-6 pt-6 border-t border-brand-sky-light">
                      <p className="text-[10px] uppercase font-mono tracking-widest text-brand-charcoal/50 font-bold mb-3">Package Highlights</p>
                      <ul className="space-y-2">
                        {pkg.includes.map((inc, idx) => (
                          <li key={idx} className="flex items-start space-x-3 text-xs text-brand-charcoal/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-warm-dark mt-1.5 shrink-0"></span>
                            <span className="leading-tight">{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => onBookNowClick(pkg.id)}
                    className={`mt-8 w-full py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm ${
                      pkg.popular 
                        ? "bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal font-extrabold" 
                        : "bg-brand-sky-light/80 hover:bg-brand-sky text-brand-charcoal"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Reserve Package</span>
                  </button>

                </div>
              ))}
            </div>
          </div>
        )}

      </section>

      {/* 5. Memberships Section (Optional / Premium pricing tiers) */}
      <section id="memberships-section" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-brand-charcoal text-white rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-sky-medium/10 to-brand-warm/10 pointer-events-none"></div>
          
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-sky font-bold">
            Elevate Your Routine
          </span>
          
          <h3 className="font-serif text-2xl sm:text-3xl text-brand-cream-light font-semibold tracking-tight mt-3">
            Lumina Wellness Memberships
          </h3>
          
          <p className="text-xs sm:text-sm text-brand-cream/70 max-w-xl mx-auto mt-4 leading-relaxed">
            Commit to ongoing physical balance. Gain access to priority bookings, complimentary essential oils upgrades, and savings on all treatments.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 max-w-2xl mx-auto text-left">
            {[
              { 
                tier: "Radiance Circle", 
                price: "$110/mo", 
                perks: ["One 60-Min Custom Massage monthly", "10% off any secondary facial or scrub", "Priority holiday booking queue"] 
              },
              { 
                tier: "Ascent Circle", 
                price: "$195/mo", 
                perks: ["One 90-Min Massage OR Signature Mud wrap", "One 60-Min Balancing Facial monthly", "Unlimited private lounge access"] 
              }
            ].map((club, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6 relative">
                <h4 className="font-serif text-lg font-bold text-brand-cream-light">{club.tier}</h4>
                <p className="text-brand-sky font-bold text-xl mt-1">{club.price}</p>
                <ul className="space-y-1.5 mt-4 text-xs text-brand-cream/80">
                  {club.perks.map((p, pIdx) => (
                    <li key={pIdx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-sky shrink-0"></span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-brand-cream/50 mt-8">
            No initiation fees. Cancel or pause online anytime with 14 days notice.
          </p>
        </div>
      </section>

    </div>
  );
}
