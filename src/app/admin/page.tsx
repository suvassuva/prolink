"use client";

import React from "react";
import { 
  Users, 
  UserCircle, 
  BarChart3, 
  TrendingUp, 
  Plus, 
  QrCode, 
  FileText,
  ChevronRight,
  Search,
  MoreVertical
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatCard, Badge } from "@/components/admin/AdminUI";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

const recentUsers = [
  { name: "Vasu Web Solutions", username: "vasuweb", email: "contact@vasu.com", status: "active", date: "2 mins ago" },
  { name: "Rahul Designs", username: "rahul_d", email: "rahul@designs.com", status: "inactive", date: "1 hour ago" },
  { name: "Global Tech", username: "global_tech", email: "hi@global.tech", status: "active", date: "3 hours ago" },
  { name: "Priya Portfolio", username: "priya_p", email: "priya@me.com", status: "active", date: "5 hours ago" },
];

export default function AdminDashboard() {
  return (
    <>
      <AdminHeader title="Dashboard" />
      
      <main className="flex-1 overflow-y-auto p-8">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto space-y-8"
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Users" 
              value="1,245" 
              icon={Users} 
              trend={{ value: "12%", isPositive: true }}
              color="blue"
            />
            <StatCard 
              title="Total Profiles" 
              value="980" 
              icon={UserCircle} 
              trend={{ value: "5%", isPositive: true }}
              color="purple"
            />
            <StatCard 
              title="Active Today" 
              value="320" 
              icon={TrendingUp} 
              trend={{ value: "24%", isPositive: true }}
              color="green"
            />
            <StatCard 
              title="Revenue" 
              value="₹45,200" 
              icon={BarChart3} 
              trend={{ value: "8%", isPositive: true }}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Users Table */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-800">Recent Users</h2>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search users..." 
                      className="pl-10 pr-4 py-2 bg-white border border-slate-100 rounded-xl text-sm outline-none focus:border-blue-200 transition-all shadow-sm"
                    />
                  </div>
                  <Button variant="secondary" className="py-2 h-auto text-sm">View All</Button>
                </div>
              </div>

              <Card className="p-0 overflow-hidden border-none shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Time</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {recentUsers.map((user, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-semibold text-slate-800">{user.name}</p>
                              <p className="text-xs text-slate-400">@{user.username}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                          <td className="px-6 py-4">
                            <Badge variant={user.status === 'active' ? 'success' : 'info'}>
                              {user.status}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500">{user.date}</td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                              <ChevronRight size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* Quick Actions & Activity */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
                <div className="grid grid-cols-1 gap-4">
                  <button className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all group text-left border border-transparent hover:border-blue-100">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                      <Plus size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Add New User</p>
                      <p className="text-xs text-slate-500">Create a manual profile</p>
                    </div>
                  </button>
                  <button className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all group text-left border border-transparent hover:border-blue-100">
                    <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                      <QrCode size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Generate QR</p>
                      <p className="text-xs text-slate-500">For offline marketing</p>
                    </div>
                  </button>
                  <button className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all group text-left border border-transparent hover:border-blue-100">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white">
                      <FileText size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">View Reports</p>
                      <p className="text-xs text-slate-500">Download monthly PDF</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Recent Activity</h2>
                <Card className="p-6 border-none shadow-sm space-y-6">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== 2 && <div className="absolute left-2.5 top-6 bottom-[-24px] w-0.5 bg-slate-100" />}
                      <div className="w-5 h-5 rounded-full bg-blue-100 border-4 border-white ring-1 ring-blue-600 z-10" />
                      <div className="flex-1 pb-1">
                        <p className="text-sm font-medium text-slate-800">
                          <span className="font-bold text-blue-600">New Profile</span> created by Vasu
                        </p>
                        <p className="text-xs text-slate-400 mt-1">12 minutes ago</p>
                      </div>
                    </div>
                  ))}
                </Card>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  );
}
