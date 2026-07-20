/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TEAM_DATA, TRUST_BADGES } from "../data";
import { Page } from "../types";
import { Award, Compass, Heart, HeartHandshake, ShieldCheck, Mail, Calendar } from "lucide-react";

interface AboutViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function AboutView({ setCurrentPage, onBookNowClick }: AboutViewProps) {
  return (
    <div id="about-view" className="animate-fade-in bg-brand-cream-light min-h-screen">
      
      {/* Page Header */}
      <section id="about-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
        <div className="absolute inset-0 bg-brand-sky-light/35 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
            Who We Are
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            Our Story & Philosophy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Discover the healing vision behind Lumina Wellness Spa, where clinical precision, botanical purity, and sensory indulgence converge.
          </p>
        </div>
      </section>

      {/* Spa Story & Mission */}
      <section id="spa-story-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Story Left Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute top-4 left-4 w-full h-full bg-brand-sky/25 rounded-2xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=850&q=80" 
                alt="Lumina tranquil tea area and oil bottles" 
                className="w-full object-cover rounded-2xl shadow-md border border-white aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-brand-cream border border-brand-sky/35 p-5 rounded-xl shadow-lg max-w-xs">
                <p className="font-serif text-2xl font-bold text-brand-charcoal">2011</p>
                <p className="text-xs uppercase font-mono tracking-wider text-brand-charcoal/60 mt-1">Sanctuary Founded</p>
                <p className="text-xs text-brand-charcoal/70 mt-2 leading-relaxed">Starting with a two-room studio, expanding to California's premier luxury wellness suite.</p>
              </div>
            </div>

            {/* Story Right Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6 sm:space-y-8 pl-0 lg:pl-8 mt-12 lg:mt-0">
              
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
                  The Genesis
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-3 font-semibold tracking-tight">
                  Crafting a sanctuary for sensory recovery
                </h2>
              </div>

              <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                Lumina Wellness Spa was founded by Dr. Sarah Lin and Elena Rostova with a singular, clear mission: to build a physical refuge where guests could fully escape the constant sensory deluge of notifications, alerts, and urban noise, and receive clinically precise, restorative body treatment.
              </p>

              <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                We observed that modern spas often prioritized superficial aesthetic touch-ups or excessive over-the-top gimmicks. At Lumina, we chose a path of architectural honesty and biological utility. We curate therapies that are scientifically validated to lower systemic stress markers and optimize the skin's barrier.
              </p>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-brand-sky-light">
                {[
                  { 
                    icon: <Compass className="w-5 h-5 text-brand-charcoal" />, 
                    title: "Botanical Purity", 
                    desc: "Zero mineral oils, parabens, or chemical fragrances." 
                  },
                  { 
                    icon: <HeartHandshake className="w-5 h-5 text-brand-charcoal" />, 
                    title: "Clinical Care", 
                    desc: "CIDESCO certified skin & anatomy therapists." 
                  },
                  { 
                    icon: <Award className="w-5 h-5 text-brand-charcoal" />, 
                    title: "Sensory Calm", 
                    desc: "Tailored lighting, aroma levels, and custom ambient sounds." 
                  }
                ].map((pillar, idx) => (
                  <div key={idx} className="flex flex-col space-y-2">
                    <div className="w-8 h-8 rounded-full bg-brand-sky-light border border-brand-sky/20 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <h4 className="font-serif text-sm font-semibold text-brand-charcoal">{pillar.title}</h4>
                    <p className="text-xs text-brand-charcoal/70 leading-normal">{pillar.desc}</p>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Team / Therapist Bios */}
      <section id="therapists-section" className="py-20 bg-brand-cream/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-warm-dark font-bold">
              Meet the Masters
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-charcoal mt-3 font-semibold tracking-tight">
              Our Highly Certified Therapists
            </h2>
            <p className="text-xs sm:text-sm text-brand-charcoal/70 mt-4 max-w-xl mx-auto leading-relaxed">
              Every practitioner at Lumina holds multi-national medical-grade credentials and receives over 100 hours of specialized therapeutic training each year.
            </p>
            <div className="w-12 h-0.5 bg-brand-sky mx-auto mt-6"></div>
          </div>

          {/* Therapist Profiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_DATA.map((member) => (
              <div 
                key={member.id}
                className="bg-white rounded-2xl border border-brand-sky-light shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300"
              >
                
                {/* Photo */}
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Decorative gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Info block */}
                <div className="p-6 flex flex-col flex-grow">
                  
                  <h3 className="font-serif text-lg font-bold text-brand-charcoal">{member.name}</h3>
                  <p className="text-xs uppercase font-mono tracking-wider text-brand-warm-dark font-semibold mt-1">{member.role}</p>
                  
                  <p className="text-xs sm:text-sm text-brand-charcoal/75 mt-4 leading-relaxed flex-grow">
                    {member.bio}
                  </p>

                  {/* Credentials / Badges */}
                  <div className="mt-6 pt-4 border-t border-brand-sky-light">
                    <p className="text-[10px] uppercase font-mono tracking-widest text-brand-charcoal/50 font-bold mb-2">Verified Credentials</p>
                    <ul className="space-y-1.5">
                      {member.certifications.map((cert, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-brand-charcoal/80">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-tight">{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Credentials Banner */}
      <section id="certifications-banner" className="py-16 bg-white border-b border-brand-sky-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-sky-light/50 border border-brand-sky/20 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            
            <div className="flex flex-col space-y-3 max-w-xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-50 text-emerald-800 text-[11px] uppercase font-mono font-semibold rounded-full border border-emerald-100 self-start">
                CIDESCO International Approved
              </div>
              
              <h3 className="font-serif text-2xl text-brand-charcoal font-semibold tracking-tight">
                Accredited Medical-Grade Beauty Standards
              </h3>
              
              <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed">
                Lumina Spa is one of only eleven spas in California fully certified by CIDESCO (Comité International d'Esthétique et de Cosmétologie), headquartered in Zurich, Switzerland. This guarantees unmatched sanitary safety, anatomical accuracy, and product ingredient verification.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full md:w-auto">
              <button
                onClick={onBookNowClick}
                className="w-full sm:w-auto px-6 py-3.5 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal font-semibold text-xs tracking-wider uppercase rounded-full shadow-sm cursor-pointer text-center"
              >
                Book with a Specialist
              </button>
              
              <button
                onClick={() => setCurrentPage(Page.Services)}
                className="w-full sm:w-auto px-6 py-3.5 bg-white border border-brand-sky/35 hover:bg-brand-cream-light text-brand-charcoal font-semibold text-xs tracking-wider uppercase rounded-full cursor-pointer text-center"
              >
                Browse Treatments
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
