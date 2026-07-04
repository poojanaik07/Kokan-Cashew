import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Flame, HeartHandshake, Eye, Award, CheckCircle } from 'lucide-react';

export default function PublicAbout() {
  const steps = [
    { title: '1. Steaming', desc: 'Raw nuts are steam-cooked at 120°C in our factory to soften the tough outer shell and preserve the internal cashew kernel.', icon: '💨' },
    { title: '2. Slicing & Shelling', desc: 'Nuts are sliced using manual hand-operated cutters. Kernels are separated from shells, which are collected as CNSL by-products.', icon: '⚖️' },
    { title: '3. Hand Peeling', desc: 'Assigned to home workers in nearby villages. They carefully peel off the thin pinkish-brown skin (testa) of kernels.', icon: '🧤' },
    { title: '4. Grading', desc: 'Cleaned cashews returned are hand-sorted into internationally recognized grades like W180, W240, W320, splits, and pieces.', icon: '🔍' },
    { title: '5. Heat Drying', desc: 'Kernels undergo hot air treatment (Borma baking) to achieve a safe moisture profile below 5%, eliminating pests.', icon: '🔥' },
    { title: '6. Vacuum Packing', desc: 'Flushed with CO2 and Nitrogen mixture, then vacuum sealed in durable tin cans or food pouches for full freshness.', icon: '📦' }
  ];

  return (
    <div className="w-full">
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-brand-cream to-white dark:from-slate-950 dark:to-slate-900 py-16 lg:py-24 text-center space-y-4">
        <div className="mx-auto max-w-4xl px-4">
          <span className="text-xs uppercase font-mono tracking-wider text-brand-orange font-bold">KNOW OUR ROOTS</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight mt-2">
            The Story Behind Every Kernel
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Konkan Cashew ERP grew from a family-run processing unit in Sawantwadi into a leading micro-distributed enterprise platform. By fusing legacy manual skills with state-of-the-art tech, we preserve the soul of Konkan agriculture.
          </p>
        </div>
      </section>

      {/* Core Mission & Vision */}
      <section className="py-16 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission */}
            <div className="p-8 rounded-2xl bg-brand-cream dark:bg-slate-800 border border-slate-100 dark:border-slate-700 space-y-4">
              <div className="h-10 w-10 rounded-lg bg-brand-green/10 text-brand-green flex items-center justify-center dark:bg-emerald-500/10 dark:text-emerald-400">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                To empower rural Konkan women with dignified home-based income, and to provide our wholesale customers with premium, trace-verified hand-shelled cashews that sustain local coastal farming.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded-2xl bg-brand-cream dark:bg-slate-800 border border-slate-100 dark:border-slate-700 space-y-4">
              <div className="h-10 w-10 rounded-lg bg-brand-orange/15 text-brand-orange flex items-center justify-center">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                To digitize traditional agricultural value chains in Western India, proving that local micro-manufacturing can comfortably compete with large automated corporations while keeping profits in rural communities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Detailed Processing Workflow */}
      <section className="py-20 bg-brand-cream/30 dark:bg-slate-950/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Our 6-Step Processing Standards
            </h2>
            <div className="h-1 w-16 bg-brand-orange mx-auto rounded-full"></div>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
              How raw cashew nuts picked from coastal hills are prepared into premium grades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-3 group hover:border-brand-green/30 transition-all duration-300">
                <span className="text-3xl block group-hover:scale-110 transition-transform duration-300">{step.icon}</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">{step.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet our Team */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Meet Our Leaders</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs">The minds behind Konkan Cashew's decentralized operations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Member 1 */}
            <div className="text-center space-y-3">
              <div className="aspect-square w-48 h-48 rounded-full bg-brand-cream dark:bg-slate-800 mx-auto overflow-hidden border-2 border-brand-orange/20 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250" 
                  alt="Abhay Sawant" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">Abhay Sawant</h4>
                <p className="text-xs text-brand-orange font-mono uppercase tracking-wider">Founder & Managing Director</p>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-2 dark:text-slate-400">
                  A native of Sawantwadi, Abhay has over 20 years of experience in regional cashew processing.
                </p>
              </div>
            </div>

            {/* Member 2 */}
            <div className="text-center space-y-3">
              <div className="aspect-square w-48 h-48 rounded-full bg-brand-cream dark:bg-slate-800 mx-auto overflow-hidden border-2 border-brand-orange/20 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250" 
                  alt="Priya Parab" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">Priya Parab</h4>
                <p className="text-xs text-brand-orange font-mono uppercase tracking-wider">Chief Operations Executive</p>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-2 dark:text-slate-400">
                  Oversees the village distribution channels, worker registrations, and quality control metrics.
                </p>
              </div>
            </div>

            {/* Member 3 */}
            <div className="text-center space-y-3">
              <div className="aspect-square w-48 h-48 rounded-full bg-brand-cream dark:bg-slate-800 mx-auto overflow-hidden border-2 border-brand-orange/20 relative group">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250" 
                  alt="Anant Naik" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base">Anant Naik</h4>
                <p className="text-xs text-brand-orange font-mono uppercase tracking-wider">Lead Agri-Procurement Officer</p>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-2 dark:text-slate-400">
                  Maintains close relationships with regional farmer unions in Sindhudurg and manages raw purchases.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-brand-cream/30 dark:bg-slate-950/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">Our Journey Highlights</h2>
            <div className="h-1 w-10 bg-brand-orange mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8 relative">
            <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-0.5 bg-brand-green/20 -translate-x-1/2 hidden sm:block"></div>

            {/* Event 1 */}
            <div className="flex flex-col sm:flex-row items-center">
              <div className="w-full sm:w-1/2 sm:pr-8 text-left sm:text-right">
                <span className="font-mono text-xs font-bold text-brand-orange">1998</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base mt-0.5">The First Steamer</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                  Abhay's father sets up a single mechanical steam cooker in Sawantwadi village to roast cashews for small local retail shops.
                </p>
              </div>
              <div className="h-3 w-3 rounded-full bg-brand-green border-4 border-brand-cream-card relative z-10 hidden sm:block"></div>
              <div className="w-full sm:w-1/2 sm:pl-8"></div>
            </div>

            {/* Event 2 */}
            <div className="flex flex-col sm:flex-row items-center">
              <div className="w-full sm:w-1/2 sm:pr-8"></div>
              <div className="h-3 w-3 rounded-full bg-brand-green border-4 border-brand-cream-card relative z-10 hidden sm:block"></div>
              <div className="w-full sm:w-1/2 sm:pl-8 text-left">
                <span className="font-mono text-xs font-bold text-brand-orange">2010</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base mt-0.5">Decentralization Pilot</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                  Facing labor shortages in Kudal, we pilot distributing steamed nuts to 15 homemakers in Pinguli village. Kernel wholeness rate increases by 18%.
                </p>
              </div>
            </div>

            {/* Event 3 */}
            <div className="flex flex-col sm:flex-row items-center">
              <div className="w-full sm:w-1/2 sm:pr-8 text-left sm:text-right">
                <span className="font-mono text-xs font-bold text-brand-orange">2020</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base mt-0.5">300+ Active Artisans</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                  The village model expands across 12 hamlets. We construct a clean cold storage facility in Kudal MIDC to hold processed nuts securely.
                </p>
              </div>
              <div className="h-3 w-3 rounded-full bg-brand-green border-4 border-brand-cream-card relative z-10 hidden sm:block"></div>
              <div className="w-full sm:w-1/2 sm:pl-8"></div>
            </div>

            {/* Event 4 */}
            <div className="flex flex-col sm:flex-row items-center">
              <div className="w-full sm:w-1/2 sm:pr-8"></div>
              <div className="h-3 w-3 rounded-full bg-brand-green border-4 border-brand-cream-card relative z-10 hidden sm:block"></div>
              <div className="w-full sm:w-1/2 sm:pl-8 text-left">
                <span className="font-mono text-xs font-bold text-brand-orange">2026</span>
                <h4 className="font-display font-bold text-slate-900 dark:text-white text-base mt-0.5">Launch of Konkan ERP v2</h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                  Launch of our bespoke ERP platform, digitizing live stock transfers, worker wallets, real-time UPI transfers, moisture scales, and supplier bills.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
