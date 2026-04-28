"use client";

import React from "react";
import { 
  Search, 
  Eye, 
  ExternalLink, 
  Trash2,
  Filter,
  ArrowUpRight
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/admin/AdminUI";
import { motion } from "framer-motion";

const profiles = [
  { id: 1, name: "Vasu Web Solutions", username: "vasuweb", views: 1240, clicks: 320, updated: "2h ago" },
  { id: 2, name: "Rahul Designs", username: "rahul_d", views: 850, clicks: 120, updated: "5h ago" },
  { id: 3, name: "Global Tech", username: "global_tech", views: 4200, clicks: 1100, updated: "1d ago" },
  { id: 4, name: "Priya Portfolio", username: "priya_p", views: 2100, clicks: 450, updated: "3d ago" },
];

export default function ProfilesPage() {
  return (
    <>
      <AdminHeader title="Profile Management" />
      
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search profiles..." 
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl text-sm outline-none focus:border-blue-200 transition-all shadow-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-slate-600 hover:text-blue-600 transition-all shadow-sm">
              <Filter size={18} />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map((profile) => (
              <motion.div
                key={profile.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="p-6 border-none shadow-sm space-y-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-xl">
                        {profile.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 line-clamp-1">{profile.name}</h3>
                        <p className="text-sm text-slate-400">@{profile.username}</p>
                      </div>
                    </div>
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <ExternalLink size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Views</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-slate-800">{profile.views.toLocaleString()}</span>
                        <ArrowUpRight size={14} className="text-emerald-500" />
                      </div>
                    </div>
                    <div className="space-y-1 border-l border-slate-50 pl-4">
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Clicks</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-slate-800">{profile.clicks.toLocaleString()}</span>
                        <ArrowUpRight size={14} className="text-emerald-500" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="success">Online</Badge>
                      <span className="text-xs text-slate-400">Updated {profile.updated}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
