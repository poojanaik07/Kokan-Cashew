import React from 'react';
import { Leaf, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'about' | 'contact' | 'login' | 'dashboard') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-brand-brown text-amber-50/90 dark:bg-slate-950 dark:text-slate-400 border-t border-brand-orange/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green text-brand-cream dark:bg-emerald-600">
                <Leaf className="h-4.5 w-4.5" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Konkan Cashew
              </span>
            </div>
            <p className="text-xs leading-relaxed text-amber-100/70 dark:text-slate-400">
              Digitizing and elevating Sindhudurg's heritage cashew industry. Connecting organic farmers, skilled village workers, and premium wholesalers with enterprise-grade traceability and transparency.
            </p>
            <div className="flex items-center space-x-2 text-xs text-brand-orange">
              <ShieldCheck className="h-4 w-4" />
              <span>Certified ISO 22000 & FSSAI</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-brand-orange transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-brand-orange transition-colors">
                  Our Processing Journey
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-brand-orange transition-colors">
                  Get in Touch
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('login')} className="hover:text-brand-orange transition-colors text-amber-200">
                  Worker & Staff Portals
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Business Information */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Our Locations
            </h3>
            <ul className="space-y-3 text-xs text-amber-100/70 dark:text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-orange mt-0.5 shrink-0" />
                <span>
                  <strong>Kudal Factory:</strong> Plot No. B-12, MIDC Kudal, Sindhudurg District, Maharashtra, 416520
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-orange mt-0.5 shrink-0" />
                <span>
                  <strong>Vengurla Depot:</strong> Near Market Yard, Vengurla Port Road, Sindhudurg, 416516
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact details */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Contact & Support
            </h3>
            <ul className="space-y-3 text-xs text-amber-100/70 dark:text-slate-400">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-brand-orange shrink-0" />
                <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-brand-orange shrink-0" />
                <a href="mailto:info@konkancashew.com" className="hover:underline">info@konkancashew.com</a>
              </li>
              <li className="pt-2">
                <span className="block text-[10px] text-amber-100/40 uppercase tracking-widest font-mono">
                  ERP Platform Version
                </span>
                <span className="font-mono text-xs text-brand-orange font-bold">
                  v2.6.4 (Stable Release)
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-[11px] text-amber-100/50 dark:text-slate-500">
          <p>© 2026 Konkan Cashew ERP. All rights reserved. Designed for decentralized village micro-entrepreneurship in Sindhudurg, Maharashtra.</p>
        </div>
      </div>
    </footer>
  );
}
