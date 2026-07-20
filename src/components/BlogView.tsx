/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BLOG_DATA } from "../data";
import { Page, BlogPost } from "../types";
import { ArrowLeft, BookOpen, Clock, User, Tag, ArrowRight, Sparkles } from "lucide-react";

interface BlogViewProps {
  setCurrentPage: (page: Page) => void;
  onBookNowClick: () => void;
}

export default function BlogView({ setCurrentPage, onBookNowClick }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Wisdom" },
    { id: "Sleep Science", label: "Sleep Science" },
    { id: "Holistic Health", label: "Holistic Health" },
    { id: "Mindfulness", label: "Mindfulness" }
  ];

  // Filter blog posts
  const filteredPosts = BLOG_DATA.filter((post) => activeCategory === "all" || post.category === activeCategory);

  return (
    <div id="blog-view" className="animate-fade-in bg-brand-cream-light min-h-screen pb-20">
      
      {/* Page Header */}
      {!selectedPost && (
        <section id="blog-header" className="relative py-20 bg-brand-cream border-b border-brand-sky-light overflow-hidden">
          <div className="absolute inset-0 bg-brand-sky-light/40 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-warm-dark font-bold">
              Lumina Gazette
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-brand-charcoal mt-3 font-semibold tracking-tight">
              Our Wellness Journal
            </h1>
            <p className="mt-4 text-base sm:text-lg text-brand-charcoal/70 max-w-2xl mx-auto leading-relaxed">
              Curated articles, anatomical reports, and mindful breathing practices compiled directly by our resident medical directors.
            </p>
          </div>
        </section>
      )}

      {/* Main Content Body */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {selectedPost ? (
          
          /* DETAILED ARTICLE SCREEN */
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-brand-sky-light p-6 sm:p-10 shadow-sm animate-fade-in">
            
            {/* Back button */}
            <button 
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-brand-charcoal/60 hover:text-brand-charcoal mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Wellness Feed</span>
            </button>

            {/* Meta tags */}
            <div className="flex items-center space-x-4 text-xs text-brand-charcoal/50 font-mono">
              <span className="px-2.5 py-1 bg-brand-sky-light text-brand-charcoal border border-brand-sky/20 rounded-md font-semibold">
                {selectedPost.category}
              </span>
              <span>{selectedPost.date}</span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{selectedPost.readTime}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-4xl text-brand-charcoal font-semibold tracking-tight leading-tight mt-6">
              {selectedPost.title}
            </h1>

            {/* Author */}
            <div className="flex items-center space-x-3 mt-6 pb-6 border-b border-brand-sky-light">
              <div className="w-10 h-10 rounded-full bg-brand-sky border border-brand-sky/30 flex items-center justify-center font-serif text-sm font-bold text-brand-charcoal">
                {selectedPost.author.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-brand-charcoal">{selectedPost.author}</p>
                <p className="text-[10px] uppercase tracking-wider font-mono text-brand-charcoal/45">Lumina Specialist Contributor</p>
              </div>
            </div>

            {/* Big photo */}
            <div className="my-8 aspect-video overflow-hidden rounded-xl border border-brand-sky-light shadow-sm">
              <img 
                src={selectedPost.imageUrl} 
                alt={selectedPost.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Article Content */}
            <div className="prose max-w-none text-brand-charcoal/85 text-sm sm:text-base leading-relaxed space-y-6">
              {selectedPost.content.split("\n\n").map((para, idx) => (
                <p key={idx} className="indent-0">
                  {para}
                </p>
              ))}
            </div>

            {/* Footer newsletter / booking anchor */}
            <div className="mt-12 p-6 sm:p-8 bg-brand-cream border border-brand-sky/25 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="font-serif text-lg font-bold text-brand-charcoal">Inspired to start your recovery?</h4>
                <p className="text-xs text-brand-charcoal/65">Experience our bespoke botanical treatments in person.</p>
              </div>
              <button
                onClick={onBookNowClick}
                className="px-6 py-3 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-full shadow-sm cursor-pointer"
              >
                Reserve Session
              </button>
            </div>

          </div>

        ) : (
          
          /* MULTI-POST FEED SCREEN */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Feed Column (8 columns) */}
            <div className="lg:col-span-8 flex flex-col space-y-10">
              
              {/* Category tabs */}
              <div className="bg-white rounded-xl border border-brand-sky-light p-4 flex flex-wrap items-center justify-start gap-2 shadow-sm">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                      activeCategory === cat.id
                        ? "bg-brand-sky text-brand-charcoal font-bold shadow-sm"
                        : "bg-brand-cream text-brand-charcoal/70 hover:bg-brand-sky-light"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Feed items */}
              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <article 
                    key={post.id}
                    className="bg-white rounded-2xl border border-brand-sky-light p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow duration-300 group"
                  >
                    
                    {/* Realistic thumb */}
                    <div className="sm:w-1/3 aspect-[4/3] sm:aspect-square md:aspect-[4/3] rounded-xl overflow-hidden border border-brand-sky-light shrink-0">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Meta info */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        
                        <div className="flex items-center space-x-3 text-[11px] text-brand-charcoal/50 font-mono">
                          <span className="text-brand-warm-dark font-bold uppercase tracking-wider">{post.category}</span>
                          <span>{post.date}</span>
                        </div>

                        <h3 
                          onClick={() => setSelectedPost(post)}
                          className="font-serif text-lg sm:text-xl font-bold text-brand-charcoal mt-3 cursor-pointer group-hover:text-brand-warm-dark transition-colors leading-tight"
                        >
                          {post.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-brand-charcoal/70 mt-3.5 leading-relaxed">
                          {post.excerpt}
                        </p>

                      </div>

                      <div className="mt-5 pt-4 border-t border-brand-sky-light/50 flex justify-between items-center text-xs">
                        
                        <div className="flex items-center space-x-1.5 text-brand-charcoal/60">
                          <User className="w-3.5 h-3.5" />
                          <span>{post.author}</span>
                        </div>

                        <button 
                          onClick={() => setSelectedPost(post)}
                          className="inline-flex items-center space-x-1 font-bold text-brand-charcoal hover:text-brand-warm-dark cursor-pointer"
                        >
                          <span>Read Full Story</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                      </div>
                    </div>

                  </article>
                ))}
              </div>

            </div>

            {/* Right Sidebar Column (4 columns) */}
            <div className="lg:col-span-4 flex flex-col space-y-8">
              
              {/* Wellness callout */}
              <div className="bg-brand-cream border border-brand-sky/25 rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 w-20 h-20 bg-brand-sky/10 rounded-bl-full pointer-events-none"></div>
                
                <Sparkles className="w-8 h-8 text-brand-warm-dark mx-auto mb-4" />
                
                <h4 className="font-serif text-lg font-bold text-brand-charcoal leading-tight">Need a Personalized Treatment Plan?</h4>
                <p className="text-xs text-brand-charcoal/70 mt-2 leading-relaxed">
                  Our specialists are happy to analyze your stress triggers and physical concerns to formulate a bespoke treatment regimen.
                </p>

                <button
                  onClick={onBookNowClick}
                  className="mt-6 w-full py-3 bg-brand-sky hover:bg-brand-sky/80 text-brand-charcoal font-bold text-xs tracking-wider uppercase rounded-xl transition-all duration-300 cursor-pointer shadow-sm"
                >
                  Schedule Consultation
                </button>
              </div>

              {/* Quick credentials audit in blog */}
              <div className="bg-white border border-brand-sky-light rounded-2xl p-6 sm:p-8 shadow-sm">
                <h4 className="font-serif text-base font-bold text-brand-charcoal mb-4 border-b border-brand-sky-light pb-2">Medical Integrity</h4>
                <p className="text-xs text-brand-charcoal/70 leading-relaxed mb-4">
                  All medical and nutritional claims published in our journals are thoroughly vetted and clinically audited by CIDESCO-certified professionals. We prioritize absolute scientific honesty.
                </p>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-brand-sky-light rounded-full flex items-center justify-center shrink-0 border border-brand-sky/20">
                    <BookOpen className="w-4 h-4 text-brand-charcoal" />
                  </div>
                  <span className="text-[11px] font-semibold text-brand-charcoal">Peer-Reviewed Health Resources</span>
                </div>
              </div>

            </div>

          </div>
        )}
      </section>

    </div>
  );
}
