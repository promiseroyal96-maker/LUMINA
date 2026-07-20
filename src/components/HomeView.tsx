/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Page } from "../types";
import { SERVICES_DATA, TESTIMONIALS_DATA, TRUST_BADGES } from "../data";
import { Calendar, ArrowRight, Star, ArrowUpRight, Award, Flame, Heart, Sparkles, Smile, ShieldCheck } from "lucide-react";

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function HomeView({ setCurrentPage, onBookNowClick }: HomeViewProps) {
  // Take 3 featured services for preview
  const featuredServices = SERVICES_DATA.slice(0, 3);
  
  // Take first 3 testimonials for preview
  const featuredReviews = TESTIMONIALS_DATA.slice(0, 3);

  return (
    <div id="home-view" className="animate-fade-in">
      
      {/* 1. HERO SECTION */}
      <section id="hero-section" className="relative bg-brand-cream overflow-hidden py-16 sm:py-24 border-b border-brand-sky-light">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-sky filter blur-[120px] mix-blend-multiply"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-warm/30 filter blur-[120px] mix-blend-multiply"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6 sm:space-y-8">
              
              {/* Soft Tagline */}
              <div id="hero-tag" className="inline-flex items-center space-x-2 self-start px-3.5 py-1.5 bg-brand-sky-light border border-brand-sky/45 rounded-full shadow-sm">
                <Sparkles className="w-4 h-4 text-brand-charcoal" />
                <span className="font-mono text-xs uppercase tracking-widest text-brand-charcoal font-semibold">
                  A Sanctuary For The Senses
                </span>
              </div>

              {/* Headline */}
              <h1 id="hero-headline" className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-charcoal tracking-tight leading-[1.1] font-bold">
                Reconnect with your <br className="hidden sm:inline" />
                <span className="relative">
                  <span className="relative z-10 text-brand-charcoal">innermost quiet</span>
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-brand-sky/35 -z-0 rounded-sm"></span>
                </span>
              </h1>

              {/* Subheadline */}
              <p id="hero-subheadline" className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed max-w-xl">
                Step away from the sensory noise of the modern world. Experience bespoke botanical facial infusions and therapeutic deep-tissue body rituals curated by award-winning clinical specialists.
              </p>

              {/* CTA Group */}
              <div id="hero-ctas" className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                <button
                  onClick={onBookNowClick}
                  className="px-8 py-4 bg-brand-sky hover:bg-brand-sky/85 text-brand-charcoal font-medium tracking-wide rounded-full shadow-md active:scale-95 hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer text-base"
                >
                  <Calendar className="w-5 h-5 text-brand-charcoal" />
                  <span>Book Your Session</span>
                </button>
                
                <button
                  onClick={() => setCurrentPage(Page.Services)}
                  className="px-8 py-4 bg-white/70 backdrop-blur-sm border border-brand-sky/40 hover:bg-white text-brand-charcoal font-medium tracking-wide rounded-full hover:shadow-sm transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer text-base"
                >
                  <span>Explore Treatments</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Line */}
              <div id="hero-trust-summary" className="flex items-center space-x-6 pt-2">
                <div className="flex -space-x-2.5">
                  {[
                    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
                    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80"
                  ].map((img, idx) => (
                    <img 
                      key={idx}
                      src={img} 
                      alt="Happy Client Avatar" 
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div className="text-xs text-brand-charcoal/70">
                  <div className="flex items-center space-x-1 text-brand-warm-dark font-bold text-sm">
                    <Star className="w-4 h-4 fill-brand-warm text-brand-warm" />
                    <Star className="w-4 h-4 fill-brand-warm text-brand-warm" />
                    <Star className="w-4 h-4 fill-brand-warm text-brand-warm" />
                    <Star className="w-4 h-4 fill-brand-warm text-brand-warm" />
                    <Star className="w-4 h-4 fill-brand-warm text-brand-warm" />
                    <span className="ml-1 text-brand-charcoal text-xs">(4.9/5 stars)</span>
                  </div>
                  <p className="mt-0.5">Over 2,400+ fully restored minds in CA.</p>
                </div>
              </div>

            </div>

            {/* Hero Right Media (Realistic High-Quality Image) */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
                {/* Decorative background blocks */}
                <div className="absolute top-3 left-3 w-full h-full bg-brand-sky-medium rounded-2xl -z-10"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-brand-warm/25 rounded-xl -z-10"></div>
                
                {/* Main realistic photo */}
                <img 
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&h=950&q=90" 
                  alt="Lumina Luxury Spa Ambiance" 
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[4/5] hover:scale-[1.01] transition-transform duration-500 border border-white"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Micro Badge */}
                <div className="absolute bottom-6 -left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-brand-sky-light flex items-center space-x-3 max-w-xs animate-bounce-slow">
                  <div className="w-10 h-10 rounded-full bg-brand-sky/20 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-brand-charcoal" />
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-semibold text-brand-charcoal leading-none">Best Wellness Spa</h5>
                    <p className="text-[10px] text-brand-charcoal/60 mt-1 uppercase font-mono">Californian Luxe Awards 2026</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INTRO TO THE SPA */}
      <section id="intro-section" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
            The Philosophy of Lumina
          </span>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            A sanctuary where science meets serene touch
          </h2>
          
          <div className="w-16 h-0.5 bg-brand-sky mx-auto mt-6"></div>
          
          <p className="mt-8 text-base sm:text-lg text-brand-charcoal/75 leading-relaxed max-w-3xl mx-auto">
            Founded with the belief that true relaxation is not merely an occasional escape but a vital necessity, Lumina Wellness Spa offers a sensory immersion that regenerates cell tissue and releases deep-seated stress. By marrying pure organic extracts with clinically validated physical techniques, our dedicated therapists craft experiences unique to your physiological rhythm.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-brand-sky-light">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "100%", label: "Organic Botanicals" },
              { number: "12,000+", label: "Relaxing Hours" },
              { number: "4.9★", label: "Client Star Rating" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-brand-charcoal tracking-tight">{stat.number}</span>
                <span className="text-xs uppercase font-mono tracking-wider text-brand-charcoal/60 mt-2">{stat.label}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. TRUST BADGES */}
      <section id="trust-badges-section" className="bg-brand-sky-light/60 py-12 border-y border-brand-sky-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_BADGES.map((badge) => (
              <div 
                key={badge.id} 
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-300 border border-transparent hover:border-brand-sky/20"
              >
                <div className="w-10 h-10 rounded-full bg-brand-sky/30 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5.5 h-5.5 text-brand-charcoal/80" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-brand-charcoal leading-tight">
                    {badge.text}
                  </h4>
                  <p className="text-xs text-brand-charcoal/70 mt-1 leading-normal">
                    {badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES PREVIEW */}
      <section id="featured-services-section" className="py-20 bg-brand-cream/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
                Our Signature Menu
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-3 font-semibold tracking-tight">
                Featured Wellness Experiences
              </h2>
            </div>
            
            <button
              onClick={() => setCurrentPage(Page.Services)}
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal hover:text-brand-warm-dark hover:translate-x-1.5 transition-all duration-300 cursor-pointer"
            >
              <span>View Full Treatment Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grid of 3 Featured Services */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div 
                key={service.id}
                className="bg-white rounded-2xl border border-brand-sky-light overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 flex flex-col group"
              >
                {/* Service Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.imageUrl} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 px-3.5 py-1.5 bg-white/95 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider text-brand-charcoal rounded-full border border-brand-sky/20 shadow-sm">
                    {service.duration} mins
                  </div>
                  
                  {/* Category Pill */}
                  <div className="absolute bottom-4 left-4 px-3.5 py-1 bg-brand-sky text-brand-charcoal text-[11px] uppercase font-mono tracking-widest font-semibold rounded-full border border-white/40">
                    {service.category}
                  </div>
                </div>

                {/* Service Info */}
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

                  {/* Highlights list */}
                  <div className="mt-4 pt-4 border-t border-brand-sky-light">
                    <p className="text-xs uppercase font-mono tracking-wider text-brand-charcoal/50 font-bold mb-2">Key Benefits</p>
                    <ul className="space-y-1.5">
                      {service.benefits.slice(0, 2).map((b, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-xs text-brand-charcoal/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-sky shrink-0"></span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Book */}
                  <button
                    onClick={onBookNowClick}
                    className="mt-6 w-full py-2.5 bg-brand-sky-light group-hover:bg-brand-sky hover:!bg-brand-sky/85 text-brand-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors duration-300 flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-brand-charcoal" />
                    <span>Reserve Session</span>
                  </button>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS/REVIEWS SECTION */}
      <section id="testimonials-preview-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
              Shared Joys
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-3 font-semibold tracking-tight">
              Words From Our Restored Guests
            </h2>
            <div className="w-12 h-0.5 bg-brand-sky mx-auto mt-4"></div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((review) => (
              <div 
                key={review.id}
                className="bg-brand-cream-light border border-brand-sky-light/60 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Star Rating */}
                  <div className="flex space-x-1 text-brand-warm-dark">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-brand-warm text-brand-warm" />
                    ))}
                  </div>

                  <p className="mt-5 text-sm italic text-brand-charcoal/85 leading-relaxed">
                    "{review.text}"
                  </p>
                </div>

                {/* Reviewer Meta */}
                <div className="mt-6 pt-6 border-t border-brand-sky/15 flex items-center space-x-3.5">
                  <img 
                    src={review.imageUrl} 
                    alt={review.name} 
                    className="w-11 h-11 rounded-full object-cover border border-brand-sky/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-brand-charcoal">
                      {review.name}
                    </h4>
                    <p className="text-xs text-brand-charcoal/60 mt-0.5">
                      {review.role}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Big CTA for all reviews */}
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage(Page.Testimonials)}
              className="inline-flex items-center space-x-2 text-sm font-semibold text-brand-charcoal hover:text-brand-warm-dark hover:translate-x-1.5 transition-all duration-300 cursor-pointer"
            >
              <span>Read more of our 450+ verified reviews</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. BEFORE/AFTER TRUST SIGNALS */}
      <section id="results-trust-section" className="py-20 bg-brand-cream/20 border-t border-brand-sky-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Image Column */}
            <div className="relative">
              <div className="absolute inset-0 bg-brand-sky-medium rounded-2xl -rotate-2 -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?auto=format&fit=crop&w=1000&q=80" 
                alt="Therapist Preparing Botanical Masks" 
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md border-2 border-white"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-lg border border-brand-sky/30 text-xs font-mono font-medium text-brand-charcoal shadow-sm">
                Real Therapy Preparation
              </div>
            </div>

            {/* Right Text Column */}
            <div className="flex flex-col space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
                The Botanical Integrity
              </span>
              <h3 className="font-serif text-3xl text-brand-charcoal font-semibold tracking-tight leading-snug">
                Purity of elements, certified medical-grade beauty standards
              </h3>
              <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
                At Lumina, we refuse to compromise. Your skin is your body's largest organ, and it deserves food-grade nourishment. All oils used in our Swedish therapies and all serums infused in our peptide facials are certified free from synthetic chemical fragrances, toxic parabens, and endocrine-disrupting mineral oils.
              </p>
              
              <ul className="space-y-3 pt-2">
                {[
                  "Clinically audited hypoallergenic formulas only",
                  "Formulated using wild-harvested coastal sage and active botanicals",
                  "Tested skin-barrier optimization and cell renewal",
                  "CIDESCO-certified, continuously trained skin and massage practitioners"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-brand-charcoal/80">
                    <div className="w-5 h-5 rounded-full bg-brand-sky-light flex items-center justify-center shrink-0 mt-0.5 border border-brand-sky/30">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-charcoal" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <section id="final-cta-section" className="relative py-20 bg-brand-charcoal text-white overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-brand-sky filter blur-[150px] mix-blend-screen"></div>
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-warm filter blur-[150px] mix-blend-screen"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center space-y-6 sm:space-y-8">
          
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-sky font-bold">
            Reserve Your Haven
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-cream-light font-semibold tracking-tight leading-tight max-w-2xl">
            Are you ready to restore balance back to your life?
          </h2>

          <p className="text-sm sm:text-base text-brand-cream/80 leading-relaxed max-w-lg">
            We operate at limited occupancy to guarantee that every guest enjoys silent rest and our undivided therapists' care. Reserve your slot today.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onBookNowClick}
              className="w-full sm:w-auto px-8 py-4 bg-brand-sky hover:bg-brand-sky/90 text-brand-charcoal font-semibold tracking-wider uppercase text-xs rounded-full shadow-md active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Book Your Session
            </button>
            
            <button
              onClick={() => setCurrentPage(Page.Services)}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-brand-cream font-semibold tracking-wider uppercase text-xs rounded-full transition-all duration-300 cursor-pointer"
            >
              View Prices & Menu
            </button>
          </div>

          <div className="flex items-center space-x-6 pt-4 text-xs text-brand-cream/60 font-mono">
            <span>📞 Call Us: +1 (800) 555-LUXE</span>
            <span className="hidden sm:inline">•</span>
            <span>🕒 Open: Mon – Sat 9AM – 8PM</span>
          </div>

        </div>
      </section>

    </div>
  );
}
