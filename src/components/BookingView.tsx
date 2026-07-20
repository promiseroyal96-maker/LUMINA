/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { SERVICES_DATA, TEAM_DATA } from "../data";
import { Page, BookingForm, CompletedBooking } from "../types";
import { Calendar, Clock, User, Phone, Mail, MapPin, Smile, CheckCircle, ShieldCheck, Instagram, Facebook, Compass, Info, Award, Star } from "lucide-react";

interface BookingViewProps {
  preselectedServiceId: string | null;
  setPreselectedServiceId: (id: string | null) => void;
  setCurrentPage: (page: Page) => void;
}

export default function BookingView({ preselectedServiceId, setPreselectedServiceId, setCurrentPage }: BookingViewProps) {
  const [form, setForm] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    serviceId: preselectedServiceId || "",
    date: "",
    time: "",
    therapistId: "first",
    notes: ""
  });

  const [activeBooking, setActiveBooking] = useState<CompletedBooking | null>(null);
  const [generatedUsername, setGeneratedUsername] = useState("");
  const [error, setError] = useState("");

  // Sync preselected service from props
  useEffect(() => {
    if (preselectedServiceId) {
      setForm(prev => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Helper to generate a nice, aesthetic wellness username
  const generateWellnessUsername = (fullName: string): string => {
    if (!fullName) return "@guest_luminous";
    const clean = fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, "_");
    
    const suffixes = ["_glow", "_serene", "_harmony", "_wellness", "_breathe", "_luminous"];
    const randomSuffix = suffixes[Math.floor((clean.length + fullName.charCodeAt(0)) % suffixes.length)];
    return `@${clean}${randomSuffix}`;
  };

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.phone || !form.serviceId || !form.date || !form.time) {
      setError("Please complete all required fields marked with an asterisk (*).");
      return;
    }

    const username = generateWellnessUsername(form.name);
    setGeneratedUsername(username);

    const booking: CompletedBooking = {
      id: `LMN-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingDetails: { ...form },
      createdAt: new Date().toLocaleDateString(),
      status: "confirmed"
    };

    setActiveBooking(booking);
    
    // Save to localStorage
    const existing = localStorage.getItem("lumina_bookings");
    let list: CompletedBooking[] = [];
    if (existing) {
      try { list = JSON.parse(existing); } catch (e) { list = []; }
    }
    list.push(booking);
    localStorage.setItem("lumina_bookings", JSON.stringify(list));

    // Reset preselected ID in parent state
    setPreselectedServiceId(null);
  };

  const selectedServiceObj = SERVICES_DATA.find(s => s.id === form.serviceId);
  const selectedTherapistObj = TEAM_DATA.find(t => t.id === form.therapistId);

  return (
    <div id="booking-view" className="animate-fade-in bg-brand-cream-light min-h-screen pb-20">
      
      {/* Page Header */}
      <section id="booking-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
        <div className="absolute inset-0 bg-brand-sky-light/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
            Sensory Reservation
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            Schedule Your Sanctuary Session
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Reserve your treatment slot online. No prepayment required. Lock in your quiet hour with California's premier specialists.
          </p>
        </div>
      </section>

      {/* Main content split */}
      <section id="booking-body" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        
        {activeBooking ? (
          /* SUCCESS SCREEN: Digital Booking Pass and Member Username */
          <div className="max-w-2xl mx-auto bg-white border border-brand-sky rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-500">
            
            {/* Header Header */}
            <div className="bg-brand-charcoal text-white p-8 text-center relative">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-sky/20 to-transparent pointer-events-none"></div>
              
              <div className="w-12 h-12 bg-brand-sky rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-7 h-7 text-brand-charcoal" />
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky font-semibold">
                Reservation Confirmed
              </span>
              
              <h2 className="font-serif text-2xl sm:text-3xl text-brand-cream-light mt-2 font-medium">
                Your sanctuary slot is locked in.
              </h2>
              
              <p className="text-xs text-brand-cream/60 mt-1 font-mono">
                Booking ID: {activeBooking.id}
              </p>
            </div>

            {/* Pass Details */}
            <div className="p-8 space-y-6">
              
              {/* Generated Wellness Profile Box */}
              <div className="bg-brand-cream border border-brand-sky/25 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-sky/10 rounded-bl-full pointer-events-none"></div>
                
                <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-charcoal/50 font-bold">
                  Your New Wellness Identity
                </h4>
                
                <div className="flex items-center space-x-3.5 mt-3">
                  <div className="w-11 h-11 rounded-full bg-brand-sky border border-brand-sky/40 flex items-center justify-center font-serif text-lg font-bold text-brand-charcoal">
                    {activeBooking.bookingDetails.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h5 className="font-serif text-base font-bold text-brand-charcoal leading-none">
                      {activeBooking.bookingDetails.name}
                    </h5>
                    {/* Nice Generated Username */}
                    <p className="text-xs font-mono text-brand-warm-dark font-semibold mt-1">
                      {generatedUsername}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-brand-charcoal/60 mt-3 leading-relaxed">
                  We've generated your custom digital handle. Save this card — you can use your new handle <span className="font-semibold text-brand-charcoal">{generatedUsername}</span> to quickly check in, view historical records, and bypass entry forms upon your next visit.
                </p>
              </div>

              {/* Treatment details */}
              <div className="border-t border-brand-sky-light pt-6 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 font-mono">Treatment</span>
                  <p className="font-semibold text-brand-charcoal mt-1">
                    {selectedServiceObj?.name || "Bespoke Wellness Session"}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 font-mono">Therapist</span>
                  <p className="font-semibold text-brand-charcoal mt-1">
                    {selectedTherapistObj?.name || "First Available Specialist"}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 font-mono">Date</span>
                  <p className="font-semibold text-brand-charcoal mt-1">
                    {activeBooking.bookingDetails.date}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-charcoal/50 font-mono">Time Slot</span>
                  <p className="font-semibold text-brand-charcoal mt-1">
                    {activeBooking.bookingDetails.time}
                  </p>
                </div>
              </div>

              {/* Instructions and checklist */}
              <div className="bg-brand-sky-light/40 border border-brand-sky/15 rounded-xl p-5 text-xs text-brand-charcoal/80 space-y-2.5">
                <p className="font-bold flex items-center space-x-1.5 text-brand-charcoal text-sm">
                  <Info className="w-4 h-4 text-brand-charcoal" />
                  <span>Important Guest Guidelines:</span>
                </p>
                <ul className="space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>Please arrive 15 minutes prior to your schedule to enjoy our complimentary Epsom foot soak.</li>
                  <li>Wear loose, comfortable clothing. Robes, towels, and private locked lockers are fully provided.</li>
                  <li>If you need to reschedule or cancel, please notify us 24 hours in advance at <span className="font-semibold text-brand-charcoal">+1 (800) 555-LUXE</span>.</li>
                </ul>
              </div>

              {/* Reset booking */}
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveBooking(null)}
                  className="flex-1 py-3 border border-brand-sky/40 hover:bg-brand-cream-light text-brand-charcoal font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer text-center"
                >
                  Book Another Session
                </button>
                <button
                  onClick={() => setCurrentPage(Page.Home)}
                  className="flex-1 py-3 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal font-semibold text-xs uppercase tracking-wider rounded-xl cursor-pointer text-center"
                >
                  Return to Home
                </button>
              </div>

            </div>

          </div>
        ) : (
          /* FORM & INFO SPLIT */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form Left (8 columns) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-brand-sky-light p-6 sm:p-8 shadow-sm">
              
              <h2 className="font-serif text-2xl font-bold text-brand-charcoal mb-2">Book Your Quiet Hours</h2>
              <p className="text-xs text-brand-charcoal/60 mb-8 leading-relaxed">
                Fill in the form below to lock in your booking. Fields marked with an asterisk (*) are required. No credit card details are needed today.
              </p>

              {error && (
                <div className="p-4 bg-red-50 border border-red-100 text-red-800 text-xs rounded-lg mb-6 leading-relaxed">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Clara Templeton"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. concierge@example.com"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal"
                      />
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. +1 (555) 019-9233"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal"
                      />
                    </div>
                  </div>

                  {/* Treatment Selector */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Select Treatment *
                    </label>
                    <select
                      name="serviceId"
                      required
                      value={form.serviceId}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal cursor-pointer"
                    >
                      <option value="">-- Choose an experience --</option>
                      <optgroup label="Core Massages">
                        {SERVICES_DATA.filter(s => s.category === "massage").map(s => (
                          <option key={s.id} value={s.id}>{s.name} - ${s.price} ({s.duration} min)</option>
                        ))}
                      </optgroup>
                      <optgroup label="Botanical Facials">
                        {SERVICES_DATA.filter(s => s.category === "facial").map(s => (
                          <option key={s.id} value={s.id}>{s.name} - ${s.price} ({s.duration} min)</option>
                        ))}
                      </optgroup>
                      <optgroup label="Body Wraps & Scrubs">
                        {SERVICES_DATA.filter(s => s.category === "body").map(s => (
                          <option key={s.id} value={s.id}>{s.name} - ${s.price} ({s.duration} min)</option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Date & Time Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Select Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40 pointer-events-none" />
                      <input
                        type="date"
                        name="date"
                        required
                        min="2026-07-04"
                        max="2026-12-31"
                        value={form.date}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                      Select Time Slot *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-charcoal/40 pointer-events-none" />
                      <select
                        name="time"
                        required
                        value={form.time}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal cursor-pointer"
                      >
                        <option value="">-- Choose a time slot --</option>
                        <option value="09:00 AM">09:00 AM (Morning refresh)</option>
                        <option value="11:00 AM">11:00 AM (Late morning)</option>
                        <option value="01:30 PM">01:30 PM (Early afternoon)</option>
                        <option value="03:30 PM">03:30 PM (Mid afternoon)</option>
                        <option value="05:30 PM">05:30 PM (Evening twilight)</option>
                        <option value="07:00 PM">07:00 PM (Late night peace)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Therapist Choice */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                    Preferred Specialist
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    {[
                      { id: "first", label: "Any Specialist (Fastest)" },
                      { id: "team-elena", label: "Elena Rostova (Esthetics)" },
                      { id: "team-marcus", label: "Marcus Vance (Deep Tissue)" },
                      { id: "team-sarah", label: "Sarah Lin, ND (Naturopathy)" }
                    ].map((opt) => (
                      <label 
                        key={opt.id}
                        className={`border rounded-lg p-3 flex flex-col justify-between cursor-pointer transition-all ${
                          form.therapistId === opt.id
                            ? "border-brand-sky bg-brand-sky-light/50 font-semibold ring-1 ring-brand-sky/20"
                            : "border-brand-sky-light hover:bg-brand-cream-light"
                        }`}
                      >
                        <input
                          type="radio"
                          name="therapistId"
                          value={opt.id}
                          checked={form.therapistId === opt.id}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span className="text-xs text-brand-charcoal leading-snug">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-brand-charcoal/70 uppercase tracking-wide">
                    Medical, Physical, or Aroma Notes (optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder="e.g. Skin sensitivity to lavender, pressure preferences, shoulder injuries..."
                    value={form.notes}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky focus:bg-white text-sm text-brand-charcoal resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-brand-sky hover:bg-brand-sky/85 text-brand-charcoal font-semibold text-xs tracking-wider uppercase rounded-xl shadow-md transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-brand-charcoal" />
                  <span>Reserve Free Treatment Slot</span>
                </button>

                <p className="text-[11px] text-brand-charcoal/50 text-center leading-normal">
                  🔒 Your private patient metrics are protected under strict HIPPA compliant security standards. No transactional data is cached or shared.
                </p>

              </form>

            </div>

            {/* Info Right (5 columns) */}
            <div className="lg:col-span-5 flex flex-col space-y-8">
              
              {/* Location Map Placeholder (Styled Beautifully with CSS) */}
              <div className="bg-white rounded-2xl border border-brand-sky-light overflow-hidden shadow-sm">
                
                {/* Header title */}
                <div className="p-4 bg-brand-sky-light border-b border-brand-sky/20 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase text-brand-charcoal/80">Lumina Location Hub</span>
                  <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
                </div>

                {/* Simulated high-end Map */}
                <div className="relative h-64 bg-slate-100 flex items-center justify-center overflow-hidden">
                  
                  {/* Styled Map Background Lines */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute top-0 left-[20%] w-0.5 h-full bg-brand-charcoal"></div>
                    <div className="absolute top-0 left-[45%] w-0.5 h-full bg-brand-charcoal"></div>
                    <div className="absolute top-0 left-[75%] w-0.5 h-full bg-brand-charcoal"></div>
                    <div className="absolute top-[30%] left-0 w-full h-0.5 bg-brand-charcoal"></div>
                    <div className="absolute top-[65%] left-0 w-full h-0.5 bg-brand-charcoal"></div>
                    <div className="absolute -rotate-12 top-10 left-10 w-full h-4 bg-brand-sky-medium"></div>
                    <div className="absolute rotate-45 top-40 left-0 w-full h-6 bg-brand-sky"></div>
                  </div>

                  {/* Water feature */}
                  <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-sky-200/40 filter blur-lg"></div>

                  {/* Pin Dot indicator */}
                  <div className="relative flex flex-col items-center">
                    <div className="absolute -top-16 bg-brand-charcoal text-brand-cream text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-md border border-brand-sky/20 flex items-center space-x-1.5">
                      <Compass className="w-3.5 h-3.5 text-brand-sky animate-spin-slow" />
                      <span>742 Sanctuary Circle</span>
                    </div>
                    <span className="flex h-10 w-10">
                      <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-brand-sky opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-10 w-10 bg-brand-sky/40 border border-brand-sky flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-brand-charcoal" />
                      </span>
                    </span>
                  </div>

                  {/* Zoom controller mock */}
                  <div className="absolute bottom-3 right-3 flex flex-col bg-white border border-brand-sky/20 rounded-md shadow-sm text-xs font-mono font-bold divide-y divide-slate-100 text-brand-charcoal overflow-hidden">
                    <button className="px-3 py-1.5 hover:bg-slate-50 cursor-pointer">+</button>
                    <button className="px-3 py-1.5 hover:bg-slate-50 cursor-pointer">-</button>
                  </div>

                  {/* Route planner tag */}
                  <div className="absolute bottom-3 left-3 bg-white/95 text-[10px] font-bold uppercase font-mono px-3 py-1.5 rounded-md shadow-sm border border-brand-sky/20">
                    Aero Heights District
                  </div>

                </div>

                {/* Map details footer */}
                <div className="p-6 text-sm text-brand-charcoal/80 space-y-4">
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4.5 h-4.5 text-brand-warm-dark shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-brand-charcoal">Primary Sanctuary Location</p>
                      <p className="text-xs text-brand-charcoal/60 mt-0.5">742 Sanctuary Circle, Suite 100, Aero Heights, CA 90210</p>
                      <p className="text-xs text-brand-charcoal/50 mt-1">🌿 Complimentary valet and secured private underground parking.</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Phone className="w-4.5 h-4.5 text-brand-warm-dark shrink-0" />
                    <span>+1 (800) 555-LUXE (Direct Concierge Desk)</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-4.5 h-4.5 text-brand-warm-dark shrink-0" />
                    <span>concierge@luminaspa.com</span>
                  </div>

                </div>

              </div>

              {/* Hours Card */}
              <div className="bg-brand-cream border border-brand-sky/30 rounded-2xl p-6 sm:p-8 shadow-sm">
                
                <div className="flex items-center space-x-2 mb-4">
                  <Clock className="w-5 h-5 text-brand-charcoal" />
                  <h4 className="font-serif text-lg font-bold text-brand-charcoal">Opening Schedule</h4>
                </div>

                <ul className="space-y-3.5 text-sm text-brand-charcoal/85">
                  <li className="flex justify-between items-center pb-2 border-b border-brand-sky/15">
                    <span className="font-medium">Monday – Friday</span>
                    <span className="font-mono text-xs">09:00 AM – 08:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center pb-2 border-b border-brand-sky/15">
                    <span className="font-medium">Saturday</span>
                    <span className="font-mono text-xs">09:00 AM – 08:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium text-brand-warm-dark font-bold">Sunday</span>
                    <span className="font-mono text-xs text-brand-warm-dark font-bold">10:00 AM – 06:00 PM</span>
                  </li>
                </ul>

                <p className="text-[11px] text-brand-charcoal/55 mt-4 leading-normal">
                  Note: Holidays may experience modified operating routines. Please check your member panel or call the front desk to confirm special dates.
                </p>
              </div>

            </div>

          </div>
        )}

      </section>

    </div>
  );
}
