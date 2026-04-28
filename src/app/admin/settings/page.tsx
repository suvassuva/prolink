"use client";

import React, { useState } from "react";
import { 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  Mail, 
  Lock,
  Moon,
  Sun,
  Save,
  User
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [registrations, setRegistrations] = useState(true);

  return (
    <>
      <AdminHeader title="Admin Settings" />
      
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          <div className="grid grid-cols-1 gap-8">
            
            {/* General Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-800">
                <Settings size={20} className="text-blue-600" />
                <h2 className="text-xl font-bold">Platform Configuration</h2>
              </div>
              <Card className="p-0 border-none shadow-sm divide-y divide-slate-50">
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">Allow New Registrations</p>
                    <p className="text-sm text-slate-500">Enable or disable new user signups on the platform</p>
                  </div>
                  <button 
                    onClick={() => setRegistrations(!registrations)}
                    className={`w-14 h-8 rounded-full transition-all relative ${registrations ? 'bg-blue-600' : 'bg-slate-200'}`}
                  >
                    <motion.div 
                      animate={{ x: registrations ? 26 : 4 }}
                      className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm" 
                    />
                  </button>
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">Default Theme Mode</p>
                    <p className="text-sm text-slate-500">Set the default appearance for all public profiles</p>
                  </div>
                  <div className="flex bg-slate-100 p-1 rounded-xl">
                    <button 
                      onClick={() => setDarkMode(false)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${!darkMode ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
                    >
                      <Sun size={16} /> Light
                    </button>
                    <button 
                      onClick={() => setDarkMode(true)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${darkMode ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
                    >
                      <Moon size={16} /> Dark
                    </button>
                  </div>
                </div>

                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">Maintenance Mode</p>
                    <p className="text-sm text-slate-500">Show a maintenance screen to all users</p>
                  </div>
                  <button className="w-14 h-8 bg-slate-200 rounded-full transition-all relative">
                    <div className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm" />
                  </button>
                </div>
              </Card>
            </div>

            {/* Admin Profile */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-800">
                <User size={20} className="text-blue-600" />
                <h2 className="text-xl font-bold">Admin Profile</h2>
              </div>
              <Card className="p-8 border-none shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 border-2 border-dashed border-blue-200 relative group cursor-pointer overflow-hidden">
                    <User size={40} />
                    <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <p className="text-[10px] font-bold text-blue-600 uppercase">Change</p>
                    </div>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Display Name</label>
                      <input 
                        type="text" 
                        defaultValue="Super Admin" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:bg-white focus:border-blue-200 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Admin Email</label>
                      <input 
                        type="email" 
                        defaultValue="admin@prolink.com" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:bg-white focus:border-blue-200 outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end gap-3">
                  <Button variant="secondary">Cancel</Button>
                  <Button className="flex items-center gap-2 px-8">
                    <Save size={18} />
                    Save Settings
                  </Button>
                </div>
              </Card>
            </div>

            {/* Security */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-800">
                <Shield size={20} className="text-blue-600" />
                <h2 className="text-xl font-bold">Security & Authentication</h2>
              </div>
              <Card className="p-6 border-none shadow-sm flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                    <Lock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Two-Factor Authentication</p>
                    <p className="text-sm text-slate-500">Secure your admin account with 2FA</p>
                  </div>
                </div>
                <Button variant="secondary">Configure</Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
