"use client";

import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  Eye,
  ChevronLeft,
  ChevronRight,
  Download,
  UserPlus
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Badge } from "@/components/admin/AdminUI";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

const users = [
  { id: 1, name: "Vasu Web Solutions", username: "vasuweb", email: "contact@vasu.com", status: "active", plan: "Pro", joined: "Oct 24, 2023" },
  { id: 2, name: "Rahul Designs", username: "rahul_d", email: "rahul@designs.com", status: "inactive", plan: "Free", joined: "Nov 12, 2023" },
  { id: 3, name: "Global Tech", username: "global_tech", email: "hi@global.tech", status: "active", plan: "Enterprise", joined: "Dec 05, 2023" },
  { id: 4, name: "Priya Portfolio", username: "priya_p", email: "priya@me.com", status: "active", plan: "Pro", joined: "Jan 18, 2024" },
  { id: 5, name: "Amit Sharma", username: "amit_s", email: "amit@sharma.com", status: "active", plan: "Free", joined: "Feb 02, 2024" },
  { id: 6, name: "Kiran Dev", username: "kiran_dev", email: "dev@kiran.com", status: "inactive", plan: "Pro", joined: "Feb 15, 2024" },
];

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <AdminHeader title="User Management" />
      
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by name, email or username..." 
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-xl text-sm outline-none focus:border-blue-200 transition-all shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-500 hover:text-blue-600 transition-all shadow-sm">
                <Filter size={20} />
              </button>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="secondary" className="flex items-center gap-2 px-4 py-2.5 h-auto text-sm">
                <Download size={18} />
                Export
              </Button>
              <Button className="flex items-center gap-2 px-6 py-2.5 h-auto text-sm">
                <UserPlus size={18} />
                Add User
              </Button>
            </div>
          </div>

          {/* Users Table */}
          <Card className="p-0 overflow-hidden border-none shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User Details</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Plan</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Joined Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map((user) => (
                    <motion.tr 
                      layout
                      key={user.id} 
                      className="hover:bg-slate-50/80 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{user.name}</p>
                            <p className="text-xs text-slate-400">@{user.username} • {user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm font-medium ${user.plan === 'Enterprise' ? 'text-purple-600' : user.plan === 'Pro' ? 'text-blue-600' : 'text-slate-500'}`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={user.status === 'active' ? 'success' : 'info'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{user.joined}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View Profile">
                            <Eye size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Edit User">
                            <Edit2 size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete User">
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-800">1</span> to <span className="font-semibold text-slate-800">6</span> of <span className="font-semibold text-slate-800">1,245</span> users
              </p>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 disabled:opacity-50" disabled>
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, '...', 12].map((page, i) => (
                    <button 
                      key={i}
                      className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${page === 1 ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-white hover:text-blue-600'}`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button className="p-2 text-slate-400 hover:text-slate-600">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}
