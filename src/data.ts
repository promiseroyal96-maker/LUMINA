/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, TeamMember, Testimonial, GalleryImage, BlogPost, SpaPackage } from "./types";

// Realistic Stock Images from Unsplash
export const SERVICES_DATA: Service[] = [
  {
    id: "massage-swedish",
    name: "Celestial Swedish Massage",
    category: "massage",
    description: "A classic, relaxing body therapy utilizing long, fluid strokes with premium botanical oils to dissolve muscle tension and enhance full-body circulation.",
    duration: 60,
    price: 110,
    imageUrl: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Relieves mental and physical stress", "Improves blood circulation", "Relaxes deep muscle tissue", "Increases body flexibility"]
  },
  {
    id: "massage-hotstone",
    name: "Deep Earth Hot Stone Therapy",
    category: "massage",
    description: "Smooth, heated volcanic basalt stones are placed along key energy meridians and used as massage extensions to melt away deep-seated tension.",
    duration: 75,
    price: 145,
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Melts chronic muscle tightness", "Promotes deep sensory grounding", "Boosts lymphatic flow", "Fosters profound restorative sleep"]
  },
  {
    id: "facial-botanical",
    name: "Rose & Sage Balancing Facial",
    category: "facial",
    description: "An advanced botanical therapy utilizing steam-distilled wild rose oil and cooling organic sage masks to rebalance skin pH and restore natural dewiness.",
    duration: 60,
    price: 125,
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Rehydrates and balances skin cells", "Calms red or irritated tissue", "Gentle botanical exfoliation", "Nourishes with active antioxidants"]
  },
  {
    id: "facial-peptide",
    name: "Lumina Signature Peptide Infusion",
    category: "facial",
    description: "A high-performance facial combining mild enzyme resurfacing with deep-penetrating multi-peptides to stimulate natural skin matrix replenishment.",
    duration: 75,
    price: 170,
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Diminishes fine dryness lines", "Accelerates dermal cell renewal", "Sculpts and firms facial contours", "Provides an instant, luminous radiance"]
  },
  {
    id: "body-mud",
    name: "Terrene Mineral Mud Cocoon",
    category: "body",
    description: "An absolute detoxifying treatment featuring a mineral-rich organic sea mud application, followed by a warm thermal wrap and a soothing face massage.",
    duration: 90,
    price: 195,
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Draws out deep skin impurities", "Remineralizes depleted skin", "Soothes joints and muscle soreness", "Deep full-body skin conditioning"]
  },
  {
    id: "body-scrub",
    name: "Himalayan Pink Salt Scrub & Polish",
    category: "body",
    description: "An invigorating treatment using finely ground Himalayan pink salts mixed with moisturizing jojoba oil to sweep away dry surface cells.",
    duration: 45,
    price: 95,
    imageUrl: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1000&q=80",
    benefits: ["Exfoliates rough, dull skin", "Encourates active cellular regeneration", "Prepares skin to absorb rich moisture", "Leaves skin silky, soft, and polished"]
  }
];

export const PACKAGES_DATA: SpaPackage[] = [
  {
    id: "pkg-afternoon",
    name: "Aetheria Afternoon Sanctuary",
    price: 240,
    originalPrice: 280,
    duration: 135,
    description: "A perfect mid-week refresh combining our Celestial Swedish Massage (60 min) and the Rose & Sage Balancing Facial (60 min), complete with a warm organic lavender herbal tea.",
    includes: ["60-Min Celestial Swedish Massage", "60-Min Rose & Sage Balancing Facial", "Warm herbal foot wash with Epsom salts", "Complimentary cup of organic herbal tea", "Private relaxation lounge access"]
  },
  {
    id: "pkg-royal",
    name: "Lumina Royal Head-to-Toe Escape",
    price: 340,
    originalPrice: 410,
    duration: 180,
    description: "Our signature luxurious experience. An immersive ritual designed for total physical restoration and mental quietude.",
    includes: ["75-Min Deep Earth Hot Stone Therapy", "75-Min Lumina Signature Peptide Infusion", "30-Min Himalayan Sea Salt Foot Polish", "Warm organic rosemary scalp nourishment oil", "Luxury robe and slippers provided", "Artisanal organic refreshments plate"],
    popular: true
  },
  {
    id: "pkg-duet",
    name: "The Harmony Duet (For Two)",
    price: 460,
    originalPrice: 520,
    duration: 120,
    description: "Celebrate connection in our premium double-bed treatment suite. Unwind together with custom therapies curated for relaxation side-by-side.",
    includes: ["90-Min Shared Couples Swedish Massage", "Warm aromatherapeutic scalp treatments", "Infused steam foot bath and detox treatment", "Two glasses of chilled premium kombucha or organic cider", "A box of locally made dark cacao truffles"]
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "team-elena",
    name: "Elena Rostova",
    role: "Lead Aesthetician & Skincare Specialist",
    bio: "Elena has spent over 12 years studying holistic skincare across Europe and Asia. She specializes in targeted botanical facials and deep peptide infusion therapies that restore radiance to damaged skin.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&fit=facearea&facepad=2&q=80",
    certifications: ["Licensed Esthetician (CIDESCO)", "Advanced Dermal Infusion Certification", "Botanical Skin Science Expert"]
  },
  {
    id: "team-marcus",
    name: "Marcus Vance",
    role: "Senior Massage therapist & Aromatherapist",
    bio: "With a background in kinesiology, Marcus specializes in deep tissue and hot stone therapies. He believes in tailoring every massage to release stubborn physical tension while establishing deep sensory calm.",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&fit=facearea&facepad=2&q=80",
    certifications: ["Board Certified Therapeutic Massage (BCTMB)", "Certified Aromatherapist (IFA)", "Neuromuscular Therapy (NMT)"]
  },
  {
    id: "team-sarah",
    name: "Sarah Lin, ND",
    role: "Wellness Director & Holistic Consultant",
    bio: "Dr. Sarah Lin integrates naturopathy into the spa experience. She designs our signature body mud rituals and herbal packages to promote lasting detox and internal wellness.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&fit=facearea&facepad=2&q=80",
    certifications: ["Doctor of Naturopathic Medicine (ND)", "Holistic Nutrition Specialist", "Certified Mud Therapy Practitioner"]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "review-1",
    name: "Clara Templeton",
    role: "Regular Wellness Client",
    rating: 5,
    text: "Lumina Spa is my ultimate sanctuary. The Royal Head-to-Toe Escape is worth every single dollar. From the soft lighting to Elena's incredible facial, you step into an entirely different dimension of peace.",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    date: "June 12, 2026"
  },
  {
    id: "review-2",
    name: "David Sterling",
    role: "Architect & Athlete",
    rating: 5,
    text: "As an active runner, I had chronic tension in my lower back. Marcus customized the hot stone therapy session perfectly, blending sports massage strokes. Absolute game-changer.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    date: "May 28, 2026"
  },
  {
    id: "review-3",
    name: "Sophia Martinez",
    role: "Tech Product Manager",
    rating: 5,
    text: "This is the cleanest, most serene spa I've ever visited. The design is absolutely minimal, elegant, and peaceful. The staff treat you with so much gentle care. The Rose & Sage facial left my skin glowing for days!",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    date: "April 19, 2026"
  },
  {
    id: "review-4",
    name: "Genevieve Dubois",
    role: "Creative Director",
    rating: 5,
    text: "The minute you open the door, the scent of lavender and warm essential oils welcomes you. The design, the music, the luxurious robes — everything is perfect. Lumina is a masterclass in modern luxury wellness.",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    date: "March 30, 2026"
  }
];

export const GALLERY_DATA: GalleryImage[] = [
  {
    id: "g-lobby",
    title: "Minimalist Lounge & Tea Sanctuary",
    category: "lobby",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "g-room1",
    title: "Calming Double Treatment Suite",
    category: "rooms",
    imageUrl: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "g-treatment1",
    title: "Signature Hot Stone Warmup",
    category: "treatments",
    imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "g-detail1",
    title: "Pure Cold-Pressed Herbal Oils",
    category: "details",
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "g-room2",
    title: "Epsom Salt & Jasmine Herbal Soak",
    category: "rooms",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "g-treatment2",
    title: "Gentle Herbal Face Mask Nourishment",
    category: "treatments",
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80"
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: "blog-1",
    title: "The Art of Rest: Why Restorative Sleep Prevents Dermal Aging",
    excerpt: "Deep rest is the ultimate, non-invasive skincare routine. Discover the biochemistry behind sleep cycle collagen production and how a pre-bed herbal thermal bath helps.",
    content: "Sleep is far from a passive state. It is the golden window during which our biological systems undergo intense recovery. While you rest, growth hormone surges stimulate dermal cell replication and accelerate the repair of damage sustained throughout the day from environmental stressors like ultraviolet light and pollution.\n\nFrom a skincare perspective, deep slow-wave sleep is when your body produces and cross-links new collagen fibers. Depriving yourself of this phase increases blood cortisol levels, which actively breaks down skin elasticity and blocks moisture retention.\n\nTo optimize your body's restorative sleep cycle, consider establishing a quiet ritual: a warm chamomile soak 90 minutes before bed to lower core temperature, coupled with natural lavender aromatherapeutics to transition the central nervous system into deep, healing parasympathetic dominance.",
    category: "Sleep Science",
    readTime: "4 min read",
    date: "July 1, 2026",
    imageUrl: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
    author: "Elena Rostova"
  },
  {
    id: "blog-2",
    title: "Mineral Detoxification: The Therapeutic Science of Sea Silt & Clay",
    excerpt: "For centuries, mineral mud has been celebrated for healing fatigue. We look into the biological science of transdermal ion absorption and muscle relaxation.",
    content: "Our skin is a semi-permeable membrane. When wrapped in warm mineral mud or sea silt, it undergoes a dual process of waste extraction and mineral infusion. The negative electrical charges of active clay particles draw out positively-charged heavy metal residues and environmental particulate matters nested deep in pores.\n\nSimultaneously, elements like magnesium, potassium, and calcium are slowly absorbed transdermally. Magnesium is critical for over 300 enzymatic functions, including neuromuscular relaxation. It directly decreases neural firing rates, which is why a warm mud wrap provides instant, profound relief to chronically tight joints and aching muscles.\n\nIntegrating regular mineral wrapping therapy into your wellness program helps flush metabolic acids and boosts cellular circulation, providing a feeling of lightness and physical rejuvenation.",
    category: "Holistic Health",
    readTime: "5 min read",
    date: "June 22, 2026",
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    author: "Dr. Sarah Lin, ND"
  },
  {
    id: "blog-3",
    title: "Breath as Medicine: Harnessing Vagus Nerve Tone for Instant Calm",
    excerpt: "Learn the specific 4-7-8 breathing structure used to deactivate the sympathetic nervous system and clear stress hormones within three minutes.",
    content: "Under high stress, our breathing naturally becomes rapid and shallow. This signals to our amygdala that we are in danger, triggering the release of adrenaline and cortisol. However, we have a manual override switch: our breath.\n\nBy consciously prolonging our exhalations, we activate the stretch receptors in our lungs, sending signals via the vagus nerve to slow down our heart rate. The famous 4-7-8 breathing sequence — inhaling through the nose for 4 seconds, holding for 7, and exhaling with a gentle whoosh for 8 — is scientifically proven to lower blood pressure and immediately calm anxiety.\n\nAt Lumina Spa, we begin every treatment with a brief aromatherapy inhalation and breathing rhythm to help transition you out of the 'fight or flight' state and prepare your body to fully receive the benefits of the therapy.",
    category: "Mindfulness",
    readTime: "3 min read",
    date: "May 15, 2026",
    imageUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
    author: "Marcus Vance"
  }
];

export const TRUST_BADGES = [
  { id: "badge-1", text: "CIDESCO International Certified", desc: "Gold standard in beauty & spa therapies" },
  { id: "badge-2", text: "100% Certified Organic Botanicals", desc: "Free from synthetic chemicals or phthalates" },
  { id: "badge-3", text: "15+ Years Holistic Excellence", desc: "Award-winning, highly certified clinical staff" },
  { id: "badge-4", text: "Cruelty-Free & Sustainable", desc: "Eco-friendly, ethically sourced ingredients" }
];
