/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { TESTIMONIALS_DATA } from "../data";
import { Page, Testimonial } from "../types";
import { Star, Quote, PlusCircle, CheckCircle2, Award, Sparkles, Smile } from "lucide-react";

interface TestimonialsViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function TestimonialsView({ setCurrentPage, onBookNowClick }: TestimonialsViewProps) {
  // Load existing reviews from localStorage or fallback to standard data
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [activeRatingFilter, setActiveRatingFilter] = useState<number | "all">("all");
  
  // Submit review form states
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lumina_reviews");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(TESTIMONIALS_DATA);
      }
    } else {
      setReviews(TESTIMONIALS_DATA);
    }
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    // Generate a beautiful, realistic placeholder avatar
    const avatars = [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    ];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

    const newReview: Testimonial = {
      id: `custom-${Date.now()}`,
      name,
      role: role || "Valued Spa Guest",
      rating,
      text,
      imageUrl: randomAvatar,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem("lumina_reviews", JSON.stringify(updated));

    // Reset Form
    setName("");
    setRole("");
    setRating(5);
    setText("");
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  // Filtered reviews
  const filteredReviews = reviews.filter((r) => activeRatingFilter === "all" || r.rating === activeRatingFilter);

  return (
    <div id="testimonials-view" className="animate-fade-in bg-brand-cream-light min-h-screen pb-20">
      
      {/* Page Header */}
      <section id="testimonials-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
        <div className="absolute inset-0 bg-brand-sky-light/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
            Guest Journal
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
            Client Testimonials
          </h1>
          <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Read transparent, uncensored reviews written by our verified visitors. Real guests, authentic sensory outcomes.
          </p>
        </div>
      </section>

      {/* Main content grid */}
      <section id="testimonials-body" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Review feed and filtering */}
          <div className="lg:col-span-8 flex flex-col space-y-8">
            
            {/* Filter bar */}
            <div className="bg-white rounded-xl border border-brand-sky-light p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/50">Filter Feedback:</span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Reviews" },
                  { id: 5, label: "5 Stars ★" },
                  { id: 4, label: "4 Stars ★" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveRatingFilter(item.id as number | "all")}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                      activeRatingFilter === item.id
                        ? "bg-brand-sky text-brand-charcoal font-bold"
                        : "bg-brand-cream text-brand-charcoal/70 hover:bg-brand-sky-light"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Testimonials List */}
            <div className="space-y-6">
              {filteredReviews.map((review) => (
                <div 
                  key={review.id}
                  className="bg-white rounded-2xl border border-brand-sky-light/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow duration-300 relative"
                >
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-sky/15 pointer-events-none" />

                  {/* Avatar left */}
                  <div className="shrink-0 flex flex-col items-center">
                    <img 
                      src={review.imageUrl} 
                      alt={review.name} 
                      className="w-16 h-16 rounded-full object-cover border-2 border-brand-sky/20"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[10px] font-mono text-brand-charcoal/45 mt-2">{review.date}</span>
                  </div>

                  {/* Content Right */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      {/* Stars */}
                      <div className="flex space-x-1 text-brand-warm-dark">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-brand-warm text-brand-warm" />
                        ))}
                      </div>

                      <p className="mt-3.5 text-sm sm:text-base text-brand-charcoal/85 italic leading-relaxed">
                        "{review.text}"
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-brand-sky-light/50">
                      <h4 className="font-serif text-sm font-semibold text-brand-charcoal">{review.name}</h4>
                      <p className="text-xs text-brand-charcoal/50">{review.role}</p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Write a review form */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-brand-sky-light rounded-2xl p-6 sm:p-8 shadow-sm sticky top-28">
              
              <div className="flex items-center space-x-2 mb-6">
                <PlusCircle className="w-5 h-5 text-brand-warm-dark" />
                <h3 className="font-serif text-xl font-bold text-brand-charcoal">Submit Feedback</h3>
              </div>

              <p className="text-xs text-brand-charcoal/70 leading-relaxed mb-6">
                Your healing feedback helps our clinical therapists align their techniques and coordinates bespoke updates. Share your Lumina experience.
              </p>

              {success ? (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center space-y-3 animate-fade-in">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-emerald-800">Review Submitted!</h4>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    Thank you! Your verified rating was registered and added directly to our guest ledger.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4 text-sm">
                  
                  {/* Name */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-semibold text-brand-charcoal/70">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Clara Templeton"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="px-4 py-2 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky text-brand-charcoal"
                    />
                  </div>

                  {/* Role */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-semibold text-brand-charcoal/70">Your Profession / City (optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Architect, Los Angeles"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="px-4 py-2 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky text-brand-charcoal"
                    />
                  </div>

                  {/* Rating Selector */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-semibold text-brand-charcoal/70">Star Rating *</label>
                    <div className="flex space-x-1.5 pt-1">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRating(val)}
                          className="p-1 rounded-md hover:bg-brand-sky-light/60 transition-colors cursor-pointer"
                        >
                          <Star 
                            className={`w-6 h-6 ${
                              rating >= val ? "fill-brand-warm text-brand-warm" : "text-brand-charcoal/20"
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-semibold text-brand-charcoal/70">Your Review *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share your physical or sensory transformation experience..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="px-4 py-2 bg-brand-cream-light border border-brand-sky/20 rounded-lg focus:outline-none focus:border-brand-sky text-brand-charcoal resize-none"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-brand-sky hover:bg-brand-sky/85 text-brand-charcoal font-bold tracking-wide uppercase text-xs rounded-xl shadow-sm transition-colors duration-300 cursor-pointer"
                  >
                    Post Guest Review
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Trust Quote block */}
      <section id="trust-quote-banner" className="py-20 bg-brand-charcoal text-white mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center space-y-4">
          <Award className="w-10 h-10 text-brand-sky" />
          <h3 className="font-serif text-2xl sm:text-3xl text-brand-cream-light max-w-xl font-medium tracking-tight italic leading-normal">
            "At Lumina, we view client reviews not as mere validation, but as active data lines directing our clinical approach."
          </h3>
          <p className="text-xs uppercase font-mono tracking-widest text-brand-sky mt-4">
            — Dr. Sarah Lin, ND (Naturopathic Wellness Director)
          </p>
        </div>
      </section>

    </div>
  );
}
