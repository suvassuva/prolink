"use client";

import React from "react";
import { motion } from "framer-motion";
import { Avatar, SocialLinkCard, ServiceCard } from "@/components/ProfileComponents";
import { Button } from "@/components/ui/Button";
import { 
  Globe, 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Share2,
  Download
} from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Cover Banner */}
      <div className="h-48 w-full bg-gradient-to-br from-blue-600 to-blue-400 relative">
        <div className="absolute top-4 right-4">
          <Button variant="ghost" size="icon" className="bg-white/20 backdrop-blur-md text-white border-none">
            <Share2 size={20} />
          </Button>
        </div>
      </div>

      {/* Profile Section */}
      <div className="px-6 -mt-16 relative z-10">
        <div className="flex flex-col items-center text-center">
          <Avatar 
            src="/profile.png" 
            alt="Vasu Web Solutions" 
            size="xl" 
            className="mb-4 shadow-xl"
          />
          <h1 className="text-2xl font-bold text-foreground">Vasu Web Solutions</h1>
          <p className="text-secondary mt-1 max-w-xs">We build modern websites 🚀 | Tech Enthusiast & Designer</p>
          
          {/* Main CTAs */}
          <div className="flex flex-col gap-3 mt-6 w-full max-w-md">
            <div className="flex gap-3 w-full">
              <Button className="flex-1" variant="primary" size="sm">
                <Phone size={16} className="mr-2" />
                Call
              </Button>
              <Button className="flex-1 bg-green-500 hover:bg-green-600 border-none" variant="primary" size="sm">
                <MessageCircle size={16} className="mr-2" />
                WhatsApp
              </Button>
            </div>
            <Button className="w-full shadow-lg shadow-blue-500/20" variant="primary">
              <Download size={18} className="mr-2" />
              Save Contact
            </Button>
          </div>
        </div>

        {/* Social Links */}
        <section className="mt-12 max-w-md mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-wider text-black/40 mb-4 px-2">Social Links</h2>
          <div className="flex flex-col gap-3">
            <SocialLinkCard 
              icon={Mail} 
              label="Email Us" 
              href="mailto:info@vasuwebsolutions.com" 
              color="bg-blue-500" 
            />
            <SocialLinkCard 
              icon={FaInstagram} 
              label="Instagram" 
              href="https://instagram.com" 
              color="bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500" 
            />
            <SocialLinkCard 
              icon={FaLinkedinIn} 
              label="LinkedIn" 
              href="https://linkedin.com" 
              color="bg-[#0077b5]" 
            />
            <SocialLinkCard 
              icon={Globe} 
              label="Our Website" 
              href="https://vasuwebsolutions.com" 
              color="bg-blue-600" 
            />
          </div>
        </section>

        {/* Services */}
        <section className="mt-12 max-w-md mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-wider text-black/40 mb-4 px-2">Services</h2>
          <div className="grid grid-cols-2 gap-4">
            <ServiceCard 
              title="Website Development" 
              price="From $499" 
              image="/service1.png"
            />
            <ServiceCard 
              title="Landing Page" 
              price="From $199" 
              image="/service2.png"
            />
          </div>
        </section>

        {/* Gallery */}
        <section className="mt-12 max-w-md mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-wider text-black/40 mb-4 px-2">Our Work</h2>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-white rounded-xl overflow-hidden border border-black/5 shadow-sm">
                <div className="w-full h-full bg-accent animate-pulse" />
              </div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section className="mt-12 max-w-md mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-wider text-black/40 mb-4 px-2">Location</h2>
          <div className="bg-white rounded-2xl p-4 border border-black/5 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <p className="font-semibold text-foreground">Office HQ</p>
              <p className="text-sm text-secondary">Tech Park, Phase 1, Digital City</p>
              <button className="text-primary text-xs font-bold mt-2 hover:underline">Get Directions</button>
            </div>
          </div>
        </section>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-black/5 z-50 md:hidden">
        <Button className="w-full shadow-lg shadow-blue-500/20" variant="primary">
          <Download size={20} className="mr-2" />
          Save Contact
        </Button>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl z-40 md:bottom-6"
      >
        <MessageCircle size={28} />
      </motion.button>
    </div>
  );
}
