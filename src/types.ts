/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Page {
  Home = "home",
  About = "about",
  Services = "services",
  Gallery = "gallery",
  Testimonials = "testimonials",
  Booking = "booking",
  Blog = "blog"
}

export interface Service {
  id: string;
  name: string;
  category: "massage" | "facial" | "body" | "package";
  description: string;
  duration: number; // in minutes
  price: number;
  imageUrl: string;
  benefits: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  certifications: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  imageUrl: string;
  date: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: "rooms" | "lobby" | "treatments" | "details";
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  imageUrl: string;
  author: string;
}

export interface SpaPackage {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  duration: number; // in minutes
  description: string;
  includes: string[];
  popular?: boolean;
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  date: string;
  time: string;
  therapistId: string;
  notes: string;
}

export interface CompletedBooking {
  id: string;
  bookingDetails: BookingForm;
  createdAt: string;
  status: "confirmed" | "pending";
}
