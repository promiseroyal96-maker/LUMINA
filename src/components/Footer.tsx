/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Page } from "../types";
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter, ShieldCheck } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function Footer({ setCurrentPage, onBookNowClick }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer id="app-footer" className="bg-brand-cream border-t border-brand-sky-light text-brand-charcoal pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-brand-sky/20">
          
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col space-y-4">
            <div 
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => setCurrentPage(Page.Home)}
            >
              <div className="w-9 h-9 rounded-full bg-brand-sky-light border border-brand-sky/40 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-brand-charcoal" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 2.5-4 4.5-7 4.5 3 0 5.8 2 7 4.5 1.2-2.5 4-4.5 7-4.5-3 0-5.8-2-7-4.5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c-1.5 2-4.5 3-7.5 3 3 0 6 2 7.5 4.5 1.5-2.5 4.5-4.5 7.5-4.5-3 0-6-1-7.5-3z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-wider font-semibold leading-none">LUMINA</span>
                <span className="text-[9px] uppercase font-mono tracking-[0.2em] text-brand-warm-dark font-medium mt-0.5">Wellness Spa</span>
              </div>
            </div>

            <p className="text-sm text-brand-charcoal/70 leading-relaxed">
              A sensory sanctuary designed to heal physical fatigue, restore mental quietude, and revive natural dermal glow through advanced holistic care.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-white rounded-full text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-sky-medium hover:shadow-sm transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-sky-medium hover:shadow-sm transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full text-brand-charcoal/70 hover:text-brand-charcoal hover:bg-brand-sky-medium hover:shadow-sm transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 font-mono text-xs text-brand-warm-dark font-semibold">
              Social Handle: @luminaspa
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-base font-semibold tracking-wide border-b border-brand-warm/20 pb-2">
              Explore Sanctuary
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: Page.Home, label: "Welcome & Intro" },
                { id: Page.About, label: "Our Story & Therapists" },
                { id: Page.Services, label: "Menu & Treatments" },
                { id: Page.Gallery, label: "Aesthetic Gallery" },
                { id: Page.Testimonials, label: "Client Reviews" },
                { id: Page.Blog, label: "Wellness Blog & Tips" },
                { id: Page.Booking, label: "Online Session Booking" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setCurrentPage(link.id)}
                    className="text-brand-charcoal/75 hover:text-brand-charcoal hover:translate-x-1.5 transition-all duration-300 text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hours & Contact info */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-base font-semibold tracking-wide border-b border-brand-warm/20 pb-2">
              Hours & Contact
            </h4>
            
            <ul className="space-y-3.5 text-sm text-brand-charcoal/85">
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-brand-warm-dark mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-xs uppercase tracking-wider text-brand-charcoal/60">Opening Hours</p>
                  <p className="mt-0.5">Mon – Sat: 09:00 AM – 08:00 PM</p>
                  <p>Sunday: 10:00 AM – 06:00 PM</p>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-warm-dark mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-xs uppercase tracking-wider text-brand-charcoal/60">Location</p>
                  <p className="mt-0.5">742 Sanctuary Circle, Suite 100</p>
                  <p>Aero Heights, CA 90210</p>
                </div>
              </li>

              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-warm-dark shrink-0" />
                <span>+1 (800) 555-LUXE</span>
              </li>

              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-warm-dark shrink-0" />
                <span>concierge@luminaspa.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Trust */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-serif text-base font-semibold tracking-wide border-b border-brand-warm/20 pb-2">
              Wellness Dispatch
            </h4>
            <p className="text-sm text-brand-charcoal/70 leading-relaxed">
              Subscribe to receive curated breathing tips, seasonal skincare advice, and private package offers.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-2 text-sm bg-white border border-brand-sky/35 rounded-lg focus:outline-none focus:border-brand-sky text-brand-charcoal shadow-inner"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal text-xs font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 cursor-pointer text-center shadow-sm"
                >
                  Join Circle
                </button>
              </form>
            ) : (
              <div className="p-3 bg-brand-sky-light border border-brand-sky/30 rounded-lg flex items-center space-x-2 text-sm text-brand-charcoal font-medium animate-fade-in">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>You are in the inner circle!</span>
              </div>
            )}

            {/* Certifications Badge in Footer */}
            <div className="pt-2 flex items-center space-x-2 border-t border-brand-sky/15">
              <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600" />
              </div>
              <div className="text-[11px] text-brand-charcoal/70 leading-tight">
                <p className="font-bold">CIDESCO Accredited</p>
                <p>Guaranteed medical-grade wellness</p>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-brand-charcoal/50 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Lumina Wellness Spa. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-brand-charcoal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">Cancellation Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
