"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ProfileComponents";
import { 
  Eye, 
  MousePointer2, 
  Users, 
  Edit3, 
  Share2, 
  QrCode, 
  TrendingUp,
  Settings,
  Bell
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const stats = [
    { label: "Profile Views", value: "1,284", icon: Eye, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Link Clicks", value: "856", icon: MousePointer2, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Total Leads", value: "42", icon: Users, color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-black/5 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar src="/profile.png" alt="User" size="sm" className="border-2" />
            <div>
              <h2 className="font-bold text-foreground">Vasu</h2>
              <p className="text-xs text-secondary">Pro Plan Active</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Settings size={20} />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col gap-8">
          {/* Welcome Message */}
          <section>
            <h1 className="text-2xl font-bold text-foreground">Welcome back! 👋</h1>
            <p className="text-secondary">Your profile is getting 20% more traffic this week.</p>
          </section>

          {/* Stats Grid */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <Card key={i} className="p-6 flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", stat.bg, stat.color)}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-secondary font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                </div>
              </Card>
            ))}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <section className="lg:col-span-2 flex flex-col gap-4">
              <h3 className="font-bold text-lg">Quick Actions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <Link href="/edit" className="block">
                  <Card className="p-6 text-center hover:border-primary/30 transition-colors group h-full flex flex-col items-center justify-center">
                    <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Edit3 size={24} />
                    </div>
                    <span className="font-semibold text-sm">Edit Profile</span>
                  </Card>
                </Link>
                
                <Card className="p-6 text-center hover:border-primary/30 transition-colors group cursor-pointer h-full flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Share2 size={24} />
                  </div>
                  <span className="font-semibold text-sm">Share Link</span>
                </Card>

                <Card className="p-6 text-center hover:border-primary/30 transition-colors group cursor-pointer h-full flex flex-col items-center justify-center">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                    <QrCode size={24} />
                  </div>
                  <span className="font-semibold text-sm">Generate QR</span>
                </Card>
              </div>

              {/* Insights Card */}
              <Card className="p-6 mt-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-bold text-xl mb-1">Growth Insights</h4>
                    <p className="text-blue-100 text-sm">Improve your card's performance.</p>
                  </div>
                  <div className="bg-white/20 p-2 rounded-lg">
                    <TrendingUp size={24} />
                  </div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    Add a professional video bio to increase trust.
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    Share your QR code on your LinkedIn banner.
                  </li>
                </ul>
                <Button className="mt-6 w-full bg-white text-primary hover:bg-blue-50">View Analytics</Button>
              </Card>
            </section>

            {/* Profile Preview */}
            <section className="flex flex-col gap-4">
              <h3 className="font-bold text-lg">Profile Preview</h3>
              <Card className="overflow-hidden border-black/5">
                <div className="h-24 bg-gradient-to-br from-blue-500 to-blue-400" />
                <div className="px-6 pb-6 -mt-10 flex flex-col items-center text-center">
                  <Avatar src="/profile.png" alt="Vasu" size="md" />
                  <h4 className="font-bold mt-2">Vasu Web Solutions</h4>
                  <p className="text-xs text-secondary line-clamp-1">We build modern websites 🚀</p>
                  
                  <div className="flex gap-2 mt-4 w-full">
                    <div className="h-8 bg-blue-50 rounded-lg flex-1" />
                    <div className="h-8 bg-blue-50 rounded-lg flex-1" />
                  </div>
                  
                  <Link href="/profile/vasu" className="mt-6 w-full py-2 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all text-sm">
                    View Public Page
                  </Link>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
