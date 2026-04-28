import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { 
  CreditCard, 
  Smartphone, 
  Zap, 
  Shield, 
  ArrowRight,
  ExternalLink
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <CreditCard size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">ConnectPro</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-secondary">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm">Login</Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="px-6 pt-16 pb-32 max-w-7xl mx-auto text-center md:text-left md:flex items-center gap-12">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
            <Zap size={14} /> The Future of Networking
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
            Your Professional <span className="text-primary">Identity</span> in a Tap.
          </h1>
          <p className="text-xl text-secondary max-w-xl mx-auto md:mx-0">
            Create a stunning digital business card in minutes. Share it with NFC, QR, or a simple link. No app required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link href="/edit">
              <Button size="lg" className="w-full sm:w-auto h-16 px-10 shadow-xl shadow-blue-500/20">
                Create Your Card <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
            <Link href="/profile/vasu">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-16 px-10">
                View Demo <ExternalLink size={20} className="ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="flex-1 mt-16 md:mt-0 relative">
          <div className="relative z-10 max-w-[320px] mx-auto bg-white rounded-[3rem] p-4 shadow-2xl border-[8px] border-slate-900 overflow-hidden aspect-[9/19]">
             {/* Mock Phone Content */}
             <div className="w-full h-full bg-slate-50 rounded-[2rem] overflow-hidden flex flex-col">
                <div className="h-24 bg-blue-600 w-full" />
                <div className="px-4 -mt-8 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-full border-4 border-white bg-slate-200" />
                  <div className="w-32 h-4 bg-slate-200 rounded-full mt-4" />
                  <div className="w-24 h-3 bg-slate-100 rounded-full mt-2" />
                  <div className="grid grid-cols-2 gap-2 mt-8 w-full">
                    <div className="h-8 bg-blue-50 rounded-lg" />
                    <div className="h-8 bg-blue-50 rounded-lg" />
                  </div>
                  <div className="w-full h-10 bg-blue-600 rounded-full mt-12" />
                </div>
             </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/10 blur-[100px] rounded-full -z-10" />
        </div>
      </main>

      {/* Features Grid */}
      <section id="features" className="px-6 py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 space-y-4 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
                <Smartphone size={24} />
              </div>
              <h3 className="text-xl font-bold">Mobile First</h3>
              <p className="text-secondary">Designed specifically for the mobile experience. Looks perfect on every device.</p>
            </Card>
            <Card className="p-8 space-y-4 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold">Instant Sharing</h3>
              <p className="text-secondary">Share via QR code, NFC, or link. No more carrying paper business cards.</p>
            </Card>
            <Card className="p-8 space-y-4 hover:border-primary/20 transition-colors">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold">Secure & Private</h3>
              <p className="text-secondary">Control what you share and when. Your data is encrypted and secure.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-black/5 text-center">
        <p className="text-sm text-secondary">© 2026 ConnectPro Digital Business Cards. All rights reserved.</p>
      </footer>
    </div>
  );
}
