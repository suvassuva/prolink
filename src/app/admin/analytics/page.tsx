"use client";

import React from "react";
import { 
  BarChart3, 
  TrendingUp, 
  MousePointer2, 
  Users,
  Calendar,
  ChevronDown
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatCard } from "@/components/admin/AdminUI";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";

export default function AnalyticsPage() {
  return (
    <>
      <AdminHeader title="Platform Analytics" />
      
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-slate-500">Track your platform's growth and engagement metrics.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 rounded-xl text-sm font-medium text-slate-600 hover:text-blue-600 transition-all shadow-sm">
                <Calendar size={18} />
                <span>Last 30 Days</span>
                <ChevronDown size={16} />
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-200 hover:bg-blue-700 transition-all">
                Generate Report
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Page Views" 
              value="42.5K" 
              icon={BarChart3} 
              trend={{ value: "12.5%", isPositive: true }}
              color="blue"
            />
            <StatCard 
              title="Unique Users" 
              value="12.8K" 
              icon={Users} 
              trend={{ value: "8.2%", isPositive: true }}
              color="purple"
            />
            <StatCard 
              title="Avg. Engagement" 
              value="4m 32s" 
              icon={TrendingUp} 
              trend={{ value: "2.1%", isPositive: true }}
              color="green"
            />
            <StatCard 
              title="Click Rate" 
              value="18.2%" 
              icon={MousePointer2} 
              trend={{ value: "1.5%", isPositive: false }}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Views Chart Placeholder */}
            <Card className="p-8 border-none shadow-sm h-96 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-slate-800">Profile Views Over Time</h3>
                <div className="flex gap-2">
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-blue-600" /> This Month
                  </span>
                  <span className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-slate-200" /> Last Month
                  </span>
                </div>
              </div>
              <div className="flex-1 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden">
                <div className="text-center z-10">
                  <BarChart3 size={48} className="mx-auto text-slate-200 mb-4" />
                  <p className="text-slate-400 font-medium">Views Chart Visualization</p>
                </div>
                {/* Decorative bars */}
                <div className="absolute bottom-0 left-0 right-0 h-48 flex items-end justify-around px-8">
                  {[40, 70, 45, 90, 65, 80, 55, 30, 85, 60, 45, 75].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="w-4 lg:w-8 bg-blue-100 rounded-t-lg group-hover:bg-blue-200 transition-colors"
                    />
                  ))}
                </div>
              </div>
            </Card>

            {/* Platform Distribution */}
            <Card className="p-8 border-none shadow-sm h-96 flex flex-col">
              <h3 className="text-lg font-bold text-slate-800 mb-8">Engagement by Platform</h3>
              <div className="flex-1 space-y-6 overflow-y-auto pr-2">
                {[
                  { label: "Direct Links", value: 45, color: "bg-blue-600" },
                  { label: "WhatsApp Shares", value: 30, color: "bg-emerald-500" },
                  { label: "Instagram Bio", value: 15, color: "bg-purple-500" },
                  { label: "Twitter / X", value: 10, color: "bg-slate-900" },
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-slate-700">{item.label}</span>
                      <span className="text-slate-500">{item.value}%</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className={`h-full ${item.color} rounded-full`} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
