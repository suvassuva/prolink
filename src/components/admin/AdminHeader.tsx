"use client";

import React from "react";
import { Bell, Search, User } from "lucide-react";
import { motion } from "framer-motion";

interface AdminHeaderProps {
  title: string;
}

export function AdminHeader({ title }: AdminHeaderProps) {
  return (
    <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4 lg:gap-0">
        {/* Spacer for mobile menu toggle button */}
        <div className="w-10 lg:hidden" />
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Search - Desktop */}
        <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 w-64 group focus-within:border-blue-200 transition-all">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm w-full text-slate-600 placeholder:text-slate-400"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Admin Profile */}
        <button className="flex items-center gap-3 p-1 pl-1 pr-3 hover:bg-slate-50 rounded-xl transition-colors group">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
            <User size={20} />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-semibold text-slate-800">Admin</p>
            <p className="text-xs text-slate-500">Super Admin</p>
          </div>
        </button>
      </div>
    </header>
  );
}
