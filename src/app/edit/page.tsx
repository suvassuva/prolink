"use client";

import React, { useState } from "react";
import { Palette, Moon, Sun, Check } from "lucide-react";
import { Card, Input, Textarea } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ProfileComponents";
import { 
  ChevronLeft, 
  Camera, 
  Plus, 
  X, 
  GripVertical,
  Globe,
  Save
} from "lucide-react";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import Link from "next/link";
import { motion, Reorder } from "framer-motion";

export default function EditProfilePage() {
  const [socialLinks, setSocialLinks] = useState([
    { id: "1", platform: "Instagram", url: "https://instagram.com/vasu" },
    { id: "2", platform: "LinkedIn", url: "https://linkedin.com/in/vasu" },
  ]);

  const [services, setServices] = useState([
    { id: "1", title: "Website Development", price: "$499" },
    { id: "2", title: "Landing Page", price: "$199" },
  ]);

  const [selectedColor, setSelectedColor] = useState("#2563EB");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const colors = [
    { name: "Blue", value: "#2563EB" },
    { name: "Purple", value: "#7C3AED" },
    { name: "Emerald", value: "#059669" },
    { name: "Rose", value: "#E11D48" },
    { name: "Amber", value: "#D97706" },
    { name: "Slate", value: "#334155" },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="bg-white border-b border-black/5 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="w-10 h-10 rounded-full flex items-center justify-center bg-accent text-foreground hover:bg-black/10 transition-colors">
              <ChevronLeft size={20} />
            </Link>
            <h1 className="font-bold text-lg">Edit Profile</h1>
          </div>
          <Button variant="ghost" className="text-primary font-bold">Preview</Button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 flex flex-col gap-8">
        {/* Profile Identity */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <Avatar src="/profile.png" alt="Profile" size="xl" className="border-4 border-white shadow-md" />
              <button className="absolute bottom-1 right-1 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center border-2 border-white shadow-lg hover:scale-110 transition-transform">
                <Camera size={18} />
              </button>
            </div>
            <p className="text-sm text-secondary font-medium">Recommended: 400x400px JPG or PNG</p>
          </div>

          <Card className="p-6 flex flex-col gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Full Name</label>
              <Input placeholder="Enter your name" defaultValue="Vasu Web Solutions" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Bio</label>
              <Textarea placeholder="Write a short bio..." defaultValue="We build modern websites 🚀" />
            </div>
          </Card>
        </section>

        {/* Theme & Appearance */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Palette size={20} className="text-primary" />
            <h2 className="font-bold text-lg">Theme & Appearance</h2>
          </div>
          <Card className="p-6 flex flex-col gap-8">
            {/* Color Selection */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Primary Theme Color</label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.value)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm group-active:scale-95 border-2"
                      style={{ 
                        backgroundColor: color.value,
                        borderColor: selectedColor === color.value ? color.value : 'transparent',
                        boxShadow: selectedColor === color.value ? `0 0 0 2px white, 0 0 0 4px ${color.value}` : 'none'
                      }}
                    >
                      {selectedColor === color.value && <Check size={20} className="text-white" />}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-tight ${selectedColor === color.value ? 'text-primary' : 'text-slate-400'}`}>
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Appearance Toggle */}
            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
              <div>
                <p className="font-bold text-slate-800">Card Theme Mode</p>
                <p className="text-sm text-slate-500">Toggle between light and dark profile theme</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setIsDarkMode(false)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${!isDarkMode ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
                >
                  <Sun size={16} /> Light
                </button>
                <button 
                  onClick={() => setIsDarkMode(true)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${isDarkMode ? 'bg-white text-primary shadow-sm' : 'text-slate-500'}`}
                >
                  <Moon size={16} /> Dark
                </button>
              </div>
            </div>
          </Card>
        </section>

        {/* Contact Info */}
        <section className="flex flex-col gap-4">
          <h2 className="font-bold text-lg">Contact Information</h2>
          <Card className="p-6 flex flex-col gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Email</label>
              <Input placeholder="email@example.com" defaultValue="hello@vasuwebsolutions.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Phone / WhatsApp</label>
              <Input placeholder="+1 234 567 890" defaultValue="+91 98765 43210" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-secondary uppercase tracking-wider">Website URL</label>
              <Input placeholder="https://..." defaultValue="https://vasuwebsolutions.com" />
            </div>
          </Card>
        </section>

        {/* Social Links Manager */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">Social Links</h2>
            <Button size="sm" variant="ghost" className="text-primary p-0 h-auto font-bold flex items-center gap-1">
              <Plus size={16} /> Add Link
            </Button>
          </div>
          
          <div className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <Card key={link.id} className="p-3 flex items-center gap-3">
                <div className="text-black/20 cursor-grab">
                  <GripVertical size={20} />
                </div>
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-secondary">
                  {link.platform === "Instagram" ? <FaInstagram size={18} /> : <FaLinkedinIn size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-secondary uppercase tracking-tighter">{link.platform}</p>
                  <p className="text-sm text-foreground truncate">{link.url}</p>
                </div>
                <button className="w-8 h-8 rounded-full flex items-center justify-center text-black/20 hover:text-red-500 hover:bg-red-50 transition-colors">
                  <X size={18} />
                </button>
              </Card>
            ))}
          </div>
        </section>

        {/* Services Manager */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">Services</h2>
            <Button size="sm" variant="ghost" className="text-primary p-0 h-auto font-bold flex items-center gap-1">
              <Plus size={16} /> Add Service
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service) => (
              <Card key={service.id} className="p-4 border-dashed border-2 flex flex-col gap-3 group relative">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold">{service.title}</p>
                    <p className="text-sm text-primary font-medium">{service.price}</p>
                  </div>
                  <button className="text-black/20 hover:text-red-500 transition-colors">
                    <X size={18} />
                  </button>
                </div>
                <Button variant="outline" size="sm" className="w-full text-xs">Edit Details</Button>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Save Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-xl border-t border-black/5 z-40">
        <div className="max-w-3xl mx-auto">
          <Button className="w-full h-14 text-lg shadow-xl shadow-blue-500/30" variant="primary">
            <Save size={20} className="mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
