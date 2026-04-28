"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CreditCard, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, Input } from "@/components/ui/Card";
import { FaGoogle, FaGithub } from "react-icons/fa6";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-6"
      >
        <Link href="/" className="inline-flex items-center gap-2 group">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
            <CreditCard size={28} />
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">ConnectPro</span>
        </Link>
        <h2 className="text-3xl font-extrabold text-slate-900">Create your account</h2>
        <p className="text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <Card className="p-8 border-none shadow-xl shadow-slate-200/60 space-y-6">
          <form className="space-y-5">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input 
                  type="text" 
                  placeholder="Vasu Sharma" 
                  className="pl-12 h-12 bg-slate-50 border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="pl-12 h-12 bg-slate-50 border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input 
                  type="password" 
                  placeholder="••••••••" 
                  className="pl-12 h-12 bg-slate-50 border-slate-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 transition-all"
                />
              </div>
            </div>

            <p className="text-[10px] text-slate-400 text-center px-4 leading-relaxed">
              By signing up, you agree to our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
            </p>

            <Button className="w-full h-12 text-lg font-bold shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
              Get Started <ArrowRight size={20} className="ml-2" />
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-400 font-medium uppercase tracking-widest text-[10px]">Or join with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
              <FaGoogle className="text-red-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-slate-700">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 px-4 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors group">
              <FaGithub className="text-slate-900 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-slate-700">GitHub</span>
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
